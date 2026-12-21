import sys,os,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from scene import *
os.makedirs(OUT+'/film',exist_ok=True); R=math.radians
ease=lambda x:x*x*(3-2*x)
def shot1():
    s=reset(540,960,26); p=sweep('#121118'); p.visible_glossy=False; g=studio(.02)
    m=mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05); o=star(m=m); o.location=(0,0,1.5); o.scale=(1.05,)*3
    a=area((-2.8,.5,3.5),(0,0,1.5),.7,0,'#ffffff',3.4); b=area((2.9,.6,2.3),(0,0,1.5),.6,0,'#c4d8f7',3.2); c=area((0,-3.4,5.4),(0,0,1.5),1.6,0,'#ded6ff')
    C=cam((0,-7.8,1.75),(0,0,1.5),62)
    for f in range(0,30):
        k=f/29; l=ease(min(1,k*1.25)); o.rotation_euler=(R(90),R(-10+4*k),R(-58+44*k)); g.inputs[1].default_value=.015+.34*l**2; a.data.energy=20+420*l; b.data.energy=260*ease(max(0,min(1,(k-.3)*1.8))); c.data.energy=260*ease(max(0,min(1,(k-.5)*2))); C.location.y=-7.9+.7*k; render(f'{OUT}/film/{f:03d}.png')
def shot2():
    s=reset(540,960,26); p=sweep('#cdc4f1'); p.visible_glossy=False; studio(1.0)
    m=mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05); o=star(m=m); o.scale=(1.05,)*3
    area((-3.2,-3.2,4.6),(0,0,1.4),2.6,420,'#ffffff'); area((3.6,-2,3),(0,0,1.4),1.4,200,'#cfe0f2',3); C=cam((0,-7.2,1.7),(0,0,1.5),62)
    for f in range(30,67):
        k=(f-30)/36; o.location=(0,0,1.5+.07*math.sin(k*math.pi*2)); o.rotation_euler=(R(90),R(-8),R(-14+190*ease(k)*.85+190*k*.15)); C.location=(0,-7.2+.5*k,1.7); render(f'{OUT}/film/{f:03d}.png')
def shot3():
    s=reset(540,960,26); p=sweep('#c6dbf2'); p.visible_glossy=False; studio(1.0)
    m=mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05); S=[star(m=m),star(m=m),star(m=m)]; P=[(-.36,0,1.42,.98),(.62,.15,2.42,.50),(.80,-.25,.72,.66)]
    area((-3.2,-3.2,4.6),(0,0,1.4),2.6,420,'#ffffff'); area((3.6,-2,3),(0,0,1.4),1.4,200,'#e9e2ff',3); C=cam((0,-6.9,1.62),(.06,0,1.52),62)
    for f in range(67,90):
        k=(f-67)/22
        for i,(o,(x,y,z,sc)) in enumerate(zip(S,P)):
            q=ease(max(0,min(1,(k*2.6-i*.42)))) if i else 1; o.location=(x,y,z+.05*math.sin(k*3+i)); o.scale=(max(.001,sc*q),)*3; o.rotation_euler=(R(90),R(-8+6*i),R(-30+50*k+(1-q)*160+i*18))
        C.location.y=-7.1+.35*k; render(f'{OUT}/film/{f:03d}.png')
shot1(); shot2(); shot3()
