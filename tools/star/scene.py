import bpy, math, sys, os
from mathutils import Vector
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
def reset(w=540,h=960,spl=48,alpha=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spl; s.cycles.use_denoising=True
    try: s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception: pass
    s.cycles.max_bounces=8; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=alpha
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    s.view_settings.view_transform='AgX' if True else 'Standard'; s.view_settings.look='AgX - Medium High Contrast'
    s.render.use_persistent_data=True
    w_=bpy.data.worlds.new('w'); s.world=w_; w_.use_nodes=True
    return s
def world(c,st): 
    b=bpy.context.scene.world.node_tree.nodes.get('Background') or bpy.context.scene.world.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(*c,1); b.inputs[1].default_value=st
def hexc(h):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4); return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))
def mat(name,color='#ffffff',**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*hexc(color),1)
    for a,v in k.items():
        n=a.replace('_',' ')
        for i in b.inputs:
            if i.name.lower()==n.lower(): i.default_value=v
    return m
def emit(name,color,st):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); o=t.nodes.new('ShaderNodeOutputMaterial'); e.inputs[0].default_value=(*hexc(color),1); e.inputs[1].default_value=st; t.links.new(e.outputs[0],o.inputs[0]); return m
def obj(name,v,f,m=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    if m: me.materials.append(m)
    return o
# --- the sparkle, inflated: same outline as the vector star
def bez(p0,p1,p2,p3,t): u=1-t; return tuple(u**3*a+3*u*u*t*b+3*u*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3))
def outline(n=60):
    q=[bez((0,1),(.075,.6),(.13,.36),(.24,.24),i/n) for i in range(n)]+[bez((.24,.24),(.36,.13),(.6,.075),(1,0),i/n) for i in range(n)]
    pts=[]
    for k in range(4):
        a=-k*math.pi/2; c,s=math.cos(a),math.sin(a); pts+=[(x*c-y*s,x*s+y*c) for x,y in q]
    return [(x*(1-.0),y) for x,y in pts]
def star(name='star',T=.46,m=None,rad=36):
    P=outline(); N=len(P); v=[]; f=[]
    def z(r,x,y):
        d=math.hypot(x,y); return T*math.sqrt(max(0,1-r**2.2))*(.13+.87*math.exp(-(d*1.75)**1.6))
    for sgn in (1,-1):
        base=len(v); v.append((0,0,sgn*z(0,0,0)))
        for j in range(1,rad+1):
            r=math.sin(j/rad*math.pi/2)
            for x,y in P: v.append((x*r,y*r,sgn*z(r,x*r,y*r)))
        for i in range(N):
            a,b=base+1+i,base+1+(i+1)%N; f.append((base,b,a) if sgn>0 else (base,a,b))
        for j in range(rad-1):
            for i in range(N):
                a=base+1+j*N+i; b=base+1+j*N+(i+1)%N; c=b+N; d=a+N; f.append((a,b,c,d) if sgn>0 else (d,c,b,a))
    o=obj(name,v,f,m); o.rotation_mode='XYZ'
    import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth=True
    return o
def cam(loc,look,lens=60):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; c.lens=lens; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o; return o
def area(loc,look,size,power,color='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=hexc(color); l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def sweep(color,rough=.55,y=2.6):
    # a seamless paper sweep: floor curving into a wall (y is depth, z is up)
    prof=[(-8,0)]+[(y-1.6+1.6*math.sin(a),1.6-1.6*math.cos(a)) for a in [i/24*math.pi/2 for i in range(25)]]+[(y,12)]
    v=[];f=[]
    for x in (-14,14): v+=[(x,a,b) for a,b in prof]
    n=len(prof)
    for i in range(n-1): f.append((i,i+1,n+i+1,n+i))
    return obj('sweep',v,f,mat('paper',color,Roughness=rough))
def render(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
def studio(k=1.0,stops=None,bg=None):
    """What the chrome sees: soft bands of white, mist, powder and ink around it. bg = what the camera sees."""
    w=bpy.context.scene.world; t=w.node_tree; t.nodes.clear(); N=t.nodes.new; L=t.links.new
    tc=N('ShaderNodeTexCoord'); sep=N('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'],sep.inputs[0])
    a=N('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; L(sep.outputs['Z'],a.inputs[0]); a.inputs[1].default_value=.5; a.inputs[2].default_value=.5
    b=N('ShaderNodeMath'); b.operation='MULTIPLY_ADD'; L(sep.outputs['X'],b.inputs[0]); b.inputs[1].default_value=.16; L(a.outputs[0],b.inputs[2])
    r=N('ShaderNodeValToRGB'); L(b.outputs[0],r.inputs[0]); e=r.color_ramp.elements
    stops=stops or [(0,'#8f86c9'),(.24,'#efeaff'),(.40,'#a9c6ea'),(.47,'#15131f'),(.55,'#3b3560'),(.62,'#cfc4f4'),(.74,'#ffffff'),(.86,'#bcd6f4'),(1,'#ffffff')]
    e[0].position=stops[0][0]; e[0].color=(*hexc(stops[0][1]),1); e[1].position=stops[-1][0]; e[1].color=(*hexc(stops[-1][1]),1)
    for p,c in stops[1:-1]: x=e.new(p); x.color=(*hexc(c),1)
    g=N('ShaderNodeBackground'); L(r.outputs[0],g.inputs[0]); g.inputs[1].default_value=k
    o=N('ShaderNodeOutputWorld'); L(g.outputs[0],o.inputs[0]); return g
