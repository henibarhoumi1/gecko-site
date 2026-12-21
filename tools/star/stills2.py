import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'stills.py')).read(); exec(src.split('# coffee')[0])
# coffee, with air around it
ch=begin('#f1e9dd'); cer=mat('c','#fbf8f4',Roughness=.22,Coat_Weight=.6); cof=mat('k','#3a2115',Roughness=.12,Coat_Weight=1.0)
lathe([(0,0),(.55,0),(.6,.03),(1.12,.12),(1.16,.15),(1.12,.17),(.6,.08),(0,.07)],cer); lathe([(0,.1),(.36,.1),(.42,.13),(.62,.45),(.74,.86),(.76,.93),(.73,.94),(.69,.86),(.58,.5),(.4,.2),(0,.17)],cer); lathe([(0,.8),(.66,.8),(.69,.82)],cof)
t=torus(.24,.065,cer); t.rotation_euler=(R(90),0,0); t.location=(.86,0,.56); t.scale=(1,1.15,1); spark(ch,(0,0,2.0),.62); cam((0,-8.4,3.3),(.04,0,1.12),58); render(OUT+'/s-coffee.png')
# perfume
ch=begin('#d7cff4'); gl=mat('g','#efeaff',Roughness=.02,IOR=1.45,Transmission_Weight=1.0); jus=mat('j','#c9bdf5',Roughness=.0,IOR=1.33,Transmission_Weight=.85)
o=rbox(1.25,.55,1.55,.14,gl); o.location=(-.12,0,.79); q=rbox(1.02,.34,1.02,.09,jus); q.location=(-.12,0,.68); n=lathe([(0,1.55),(.2,1.55),(.2,1.72),(0,1.72)],ch); n.location=(-.12,0,0); k=rbox(.52,.46,.52,.1,mat('cap','#16151c',Roughness=.25,Coat_Weight=1.0)); k.location=(-.12,0,1.97); spark(ch,(.62,-.75,.62),.56,-20); cam((0,-7.8,2.0),(0,0,1.18),58); render(OUT+'/s-perfume.png')
# parcel
ch=begin('#f1e9dd'); bx=mat('bx','#c9bdf0',Roughness=.6); rb=mat('rb','#fbf8f4',Roughness=.35)
o=rbox(1.5,1.5,1.05,.06,bx); o.location=(0,0,.53); o.rotation_euler=(0,0,R(32)); a=rbox(.2,1.53,1.09,.02,rb); a.location=(0,0,.53); a.rotation_euler=(0,0,R(32)); b=rbox(1.53,.2,1.075,.02,rb); b.location=(0,0,.53); b.rotation_euler=(0,0,R(32)); spark(ch,(0,-.05,2.0),.74,20); cam((0,-8.0,3.5),(0,0,1.08),58); render(OUT+'/s-parcel.png')
# bag
ch=begin('#cfe0f2'); le=mat('le','#15141b',Roughness=.38,Coat_Weight=.35)
o=rbox(1.7,.62,1.15,.16,le,12); o.location=(0,0,.62)
for v in o.data.vertices:
    if v.co.z>0: v.co.x*=.80; v.co.y*=.62
t=torus(.46,.05,ch); t.rotation_euler=(R(90),0,0); t.location=(0,0,1.32); t.scale=(1,1.2,1); spark(ch,(0,-.36,.66),.42,14); cam((0,-7.6,2.0),(0,0,.98),58); render(OUT+'/s-bag.png')
# share image: the star on lilac, wide, room for the logo on the left
s=reset(1200,630,64); p=sweep('#cdc4f1'); p.visible_glossy=False; studio(1.0); m=mat('chrome','#f6f3ff',Metallic=1.0,Roughness=.05)
area((-3.2,-3.2,4.6),(0,0,1.4),2.6,420,'#ffffff'); area((3.6,-2,3),(0,0,1.4),1.4,200,'#cfe0f2',3)
for loc,sc,ro in [((1.55,0,1.45),1.02,22),((2.75,.1,2.42),.42,34),((2.72,-.2,.72),.56,10)]: spark(m,loc,sc,ro)
cam((0,-7.6,1.7),(0,0,1.5),50); render(OUT+'/og.png')
