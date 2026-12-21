import sys,os,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from scene import *
R=math.radians
def lathe(prof,m,n=96,name='l'):
    v=[];f=[]
    for r,z in prof:
        for i in range(n): a=i/n*2*math.pi; v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    return obj(name,v,f,m)
def rbox(sx,sy,sz,r,m,seg=8):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(scale=True); b=o.modifiers.new('b','BEVEL'); b.width=r; b.segments=seg; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def torus(R_,r,m): 
    bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=160,minor_segments=48); o=bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def ball(r,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=96,ring_count=48); o=bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def begin(paper):
    s=reset(540,960,48); p=sweep(paper); p.visible_glossy=False; studio(.8); area((-3.4,-3.0,5.2),(0,0,1),1.8,560,'#ffffff'); area((3.6,-2,3),(0,0,1.2),1.6,170,'#e6e0ff',3); return mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05)
def spark(ch,loc,sc,rot=26,tilt=-8): o=star(m=ch); o.location=loc; o.scale=(sc,)*3; o.rotation_euler=(R(90),R(tilt),R(rot)); return o
# coffee
ch=begin('#f1e9dd'); cer=mat('c','#fbf8f4',Roughness=.22,Coat_Weight=.6); cof=mat('k','#3a2115',Roughness=.12,Coat_Weight=1.0)
lathe([(0,0),(.55,0),(.6,.03),(1.12,.12),(1.16,.15),(1.12,.17),(.6,.08),(0,.07)],cer); lathe([(0,.1),(.36,.1),(.42,.13),(.62,.45),(.74,.86),(.76,.93),(.73,.94),(.69,.86),(.58,.5),(.4,.2),(0,.17)],cer); lathe([(0,.8),(.66,.8),(.69,.82)],cof)
t=torus(.24,.065,cer); t.rotation_euler=(R(90),0,0); t.location=(.86,0,.56); t.scale=(1,1.15,1); spark(ch,(0,0,1.95),.62); cam((0,-6.2,3.0),(0,0,.98),58); render(OUT+'/s-coffee.png')
# macarons
ch=begin('#dcd5f5'); cols=['#cdbff0','#f6eee2','#bcd5ef']
for i,c in enumerate(cols):
    sh=mat('s'+str(i),c,Roughness=.5); cr=mat('r'+str(i),'#fffaf3',Roughness=.6); z=.05+i*.62; dx=[0,.07,-.05][i]
    a=lathe([(0,.0),(.5,.0),(.66,.05),(.74,.14),(.76,.2),(.72,.22)],sh); a.location=(dx,0,z); b=lathe([(.70,.21),(.71,.27),(.70,.33)],cr); b.location=(dx,0,z); d=lathe([(.72,.32),(.76,.34),(.75,.41),(.67,.5),(.48,.56),(0,.58)],sh); d.location=(dx,0,z)
spark(ch,(0,-.02,2.6),.6); cam((0,-7.0,2.5),(0,0,1.38),58); render(OUT+'/s-macaron.png')
# pilates
ch=begin('#cfe0f2'); lil=mat('l','#c3b6ee',Roughness=.32,Coat_Weight=.5); wh=mat('w','#fbf8f4',Roughness=.4); blk=mat('b','#16151c',Roughness=.45)
t=torus(1.0,.085,blk); t.rotation_euler=(R(90),0,R(16)); t.location=(0,.25,1.08); 
for sx in (-1,1): p=rbox(.2,.2,.52,.08,lil); p.location=(sx*1.0*math.cos(R(16)),.25+sx*1.0*math.sin(R(16)),1.08); p.rotation_euler=(0,0,R(16))
b=ball(.5,lil); b.location=(-.5,-.75,.5); spark(ch,(.08,.2,1.12),.62,18); cam((0,-7.2,2.1),(0,0,1.05),58); render(OUT+'/s-pilates.png')
# perfume
ch=begin('#d7cff4'); gl=mat('g','#efeaff',Roughness=.02,IOR=1.45,Transmission_Weight=1.0); jus=mat('j','#c9bdf5',Roughness=.0,IOR=1.33,Transmission_Weight=.85)
o=rbox(1.25,.55,1.55,.14,gl); o.location=(0,0,.79); q=rbox(1.02,.34,1.02,.09,jus); q.location=(0,0,.68); n=lathe([(0,1.55),(.2,1.55),(.2,1.72),(0,1.72)],ch); k=rbox(.52,.46,.52,.1,mat('cap','#16151c',Roughness=.25,Coat_Weight=1.0)); k.location=(0,0,1.97); spark(ch,(.98,-.5,.52),.5,-20); cam((0,-6.8,1.9),(.08,0,1.12),58); render(OUT+'/s-perfume.png')
# parcel
ch=begin('#f1e9dd'); bx=mat('bx','#c9bdf0',Roughness=.6); rb=mat('rb','#fbf8f4',Roughness=.35)
o=rbox(1.5,1.5,1.05,.06,bx); o.location=(0,0,.53); o.rotation_euler=(0,0,R(32)); a=rbox(.2,1.53,1.08,.02,rb); a.location=(0,0,.53); a.rotation_euler=(0,0,R(32)); b=rbox(1.53,.2,1.08,.02,rb); b.location=(0,0,.53); b.rotation_euler=(0,0,R(32)); spark(ch,(0,-.05,1.85),.74,20); cam((0,-7.2,3.4),(0,0,1.0),58); render(OUT+'/s-parcel.png')
