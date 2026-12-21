import sys,os,math; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from scene import *
os.makedirs(OUT+'/cut',exist_ok=True); R=math.radians
s=reset(640,640,30,True); studio(1.0); m=mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05); o=star(m=m); cam((0,-7.4,.35),(0,0,0),112)
area((-3.2,-3.2,3.2),(0,0,0),2.2,380,'#ffffff'); area((3.6,-2,1.6),(0,0,0),1.2,180,'#cfe0f2',3)
for f in range(36):
    o.rotation_euler=(R(90),R(-10),R(-62+f*5)); render(f'{OUT}/cut/{f:03d}.png')
