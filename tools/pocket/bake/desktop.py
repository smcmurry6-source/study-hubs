"""Original desktop pixel art. Run with Pillow to build the toolbar and nine-slice frames."""
from pathlib import Path
from PIL import Image, ImageDraw

out = Path(__file__).resolve().parents[3] / 'hubs/boards/game'
ink, edge, plum = '#130f25', '#2e213d', '#60334a'
gold, sun, ivory, bronze = '#ffb641', '#ffe08c', '#fff8d2', '#b66232'
aqua, jade, deep = '#92ffe4', '#2ab796', '#126378'
red, rose, blue, steel = '#d3424e', '#ff8a71', '#89aec8', '#4d6086'

# Hand-pixelled shapes live on a 24-unit grid. The CSS displays them at 1x or 2x.
atlas = Image.new('RGBA', (24 * 9, 24))
def tile(i):
    global d
    d = ImageDraw.Draw(atlas)
    d._offset = i * 24

def box(x, y, w, h, color):
    x += d._offset
    d.rectangle((x, y, x + w - 1, y + h - 1), color)

def bevel(x, y, w, h, color, cut=1):
    box(x + cut, y, w - 2 * cut, h, color)
    box(x, y + cut, w, h - 2 * cut, color)

def shine(x, y):
    box(x-1,y,3,1,sun)
    box(x,y-1,1,3,sun)
    box(x,y,1,1,ivory)

def tooth(x, y):
    for i,w in enumerate([3,4,4,4,3,3,2,2]):
        box(x+min(i//4,1),y+i,w,1,ivory)
        box(x+5-min(i//4,1),y+i,w,1,ivory)
    box(x+3,y+1,3,4,ivory)
    box(x+1,y,2,1,'white')

# Night lamp with a warm glass core, brass handle and sparks.
tile(0)
for i,c in enumerate([ink, gold, deep]):
    bevel(7+i,1+i,10-2*i,10-2*i,c,2)
bevel(5,6,14,16,ink,2)
bevel(6,7,12,13,bronze,2)
box(8,7,8,1,sun)
box(5,9,14,1,ink)
box(6,10,12,1,gold)
box(7,11,10,7,plum)
box(8,11,8,7,red)
box(9,11,6,7,'#ff802a')
box(10,13,4,5,sun)
box(12,12,1,4,sun)
box(11,15,2,3,ivory)
box(5,18,14,3,bronze)
box(6,18,12,1,sun)
box(7,20,10,1,gold)
shine(3,6)
shine(21,14)

# Patient chart with a tooth and a red pencil.
tile(1)
for i,c in enumerate([ink, deep, aqua, ivory]):
    bevel(3+i,3+i,17-2*i,20-2*i,c)
bevel(7,1,9,6,ink)
bevel(8,2,7,4,gold)
box(10,2,3,1,ivory)
box(9,5,5,1,bronze)
box(7,9,9,1,blue)
box(7,11,6,1,blue)
box(9,13,2,5,red)
box(7,15,6,1,red)
for i in range(9):
    box(13+i,18-i,3,3,ink)
for i in range(8):
    box(14+i,18-i,2,2,rose if i<6 else gold)
    box(14+i,19-i,1,1,red)
box(13,20,1,1,sun)

# Carpenter's mallet.
tile(2)
for i in range(13):
    box(2+i,18-i,5,5,ink)
for i in range(12):
    box(3+i,18-i,3,4,bronze)
    box(3+i,18-i,2,1,gold)
for i in range(10):
    box(7+i,1+i,6,6,ink)
for i in range(10):
    box(8+i,2+i,4,4,steel)
    box(9+i,2+i,3,2,blue)
    box(10+i,2+i,2,1,ivory)
for i in range(3):
    box(12+i,6+i,4,4,bronze)
    box(13+i,6+i,3,2,sun)
shine(5,6)
shine(19,20)

# Board with pinned papers.
tile(3)
box(9,1,6,2,ink)
box(8,3,8,1,gold)
for i,c in enumerate([ink, gold, bronze, '#87413a']):
    bevel(1+i,4+i,22-2*i,17-2*i,c)
for x,y,w,h,c in [(5,8,6,9,ivory),(13,8,6,5,aqua),(14,15,5,3,sun)]:
    box(x+1,y+1,w,h,plum)
    box(x,y,w,h,c)
    box(x+2,y-1,2,2,red)
box(6,11,4,1,bronze)
box(6,13,3,1,bronze)

# Savings, the energy bolt, the harbor sun and two classmates.
tile(4)
for i,c in enumerate([ink,bronze,gold,sun,bronze]):
    bevel(1+i,1+i,22-i*2,22-i*2,c,4-i//2)
tooth(8,8)
shine(5,5)
tile(5)
for i in range(3):
    points = [(16,1+i),(4+i,13),(11,13),(7+i,22-i),(20-i,9),(13,9)]
    d.polygon([(x + d._offset, y) for x,y in points], [ink,bronze,gold][i])
for i in range(7):
    box(14-i,5+i,2,1,ivory)
tile(6)
for x,y in [(11,1),(11,20),(1,11),(20,11),(4,4),(17,4),(4,17),(17,17)]:
    box(x,y,3,3,sun)
for i,c in enumerate([bronze,gold,sun]):
    bevel(5+i,5+i,14-2*i,14-2*i,c,3-i)
box(9,8,4,2,ivory)
tile(7)
for x,y,c,hair in [(13,4,gold,bronze),(2,6,jade,plum)]:
    bevel(x,y+8,11,8,ink)
    bevel(x+1,y+9,9,6,c)
    bevel(x+1,y,9,10,hair)
    bevel(x+2,y+3,7,7,sun)
    for a in [3,7]: box(x+a,y+5,1,2,ink)
# The moon, in the sun's place once it's dark.
tile(8)
far = lambda x, y, a, b: ((x - a) ** 2 + (y - b) ** 2) ** .5
for y in range(24):
    for x in range(24):
        if far(x, y, 10.5, 12.5) < 9.6 and far(x, y, 15, 8.5) >= 7.6:
            deepest = min(9.6 - far(x, y, 10.5, 12.5), far(x, y, 15, 8.5) - 7.6)
            box(x, y, 1, 1, blue if deepest < 1.2 else sun if deepest < 2.4 else ivory)
shine(17,7)
box(21,13,1,1,sun)
atlas.save(out/'desk.webp',lossless=True)

# Repeatable enamel faces and brass trim with stepped corners and inset rivets.
for name,face,light,shade in [('navy','#222239','#474663','#161429'),
                              ('jade','#13615e','#309989','#0e3848'),
                              ('ivory','#fff1d6','#fffce7','#dcad76')]:
    panel=Image.new('RGBA',(24,24))
    d=ImageDraw.Draw(panel)
    d._offset=0
    for i,(c,k) in enumerate([(ink,3),(plum,2),(gold,2),(bronze,1),(edge,1),(light,1),(face,1)]):
        bevel(i,i,24-i*2,24-i*2,c,k)
    box(5,2,14,1,sun)
    box(6,18,12,1,shade)
    box(6,19,12,1,shade)
    for x in (3,18):
        for y in (3,18):
            box(x,y,3,3,edge)
            box(x,y,2,2,gold)
            box(x,y,1,1,ivory)
    panel.save(out/('desk-'+name+'.webp'),lossless=True)
