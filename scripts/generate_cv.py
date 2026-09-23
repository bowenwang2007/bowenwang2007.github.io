"""Generate the public English CV; requires reportlab and DejaVu fonts."""
from pathlib import Path
import re
from html import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
root = Path(__file__).resolve().parents[1]
fonts = Path('/usr/share/fonts/truetype/dejavu')
for name, file in [('CVSans','DejaVuSans.ttf'),('CVBold','DejaVuSans-Bold.ttf'),('CVSerif','DejaVuSerif.ttf')]:
    pdfmetrics.registerFont(TTFont(name,str(fonts/file)))
pdfmetrics.registerFontFamily('CVSans',normal='CVSans',bold='CVBold')
styles = {
 'name': ParagraphStyle('name',fontName='CVSerif',fontSize=25,leading=29,spaceAfter=7,textColor=HexColor('#20364d')),
 'meta': ParagraphStyle('meta',fontName='CVSans',fontSize=8,leading=11,spaceAfter=9,textColor=HexColor('#586f84')),
 'section': ParagraphStyle('section',fontName='CVBold',fontSize=9.5,leading=13,spaceBefore=11,spaceAfter=6,textColor=HexColor('#345f86'),keepWithNext=True),
 'entry': ParagraphStyle('entry',fontName='CVBold',fontSize=9.3,leading=13,spaceBefore=5,spaceAfter=3,textColor=HexColor('#20364d'),keepWithNext=True),
 'body': ParagraphStyle('body',fontName='CVSans',fontSize=8.7,leading=12.8,spaceAfter=5,textColor=HexColor('#3c5369')),
}
story=[Paragraph('Bowen Wang',styles['name']),Paragraph('2025200241@ruc.edu.cn | bowenwang2007.github.io | Beijing, China',styles['meta'])]
content=(root/'content/cv/_index.md').read_text().split('---',2)[2]
for block in re.split(r'\n\s*\n',content.strip()):
    if block.startswith('['): continue
    style='body'
    if block.startswith('## '): style='section';block=block[3:].upper()
    elif block.startswith('### '): style='entry';block=block[4:]
    block=block.replace('–','-').replace('—','-').replace('“','"').replace('”','"')
    block=escape(block)
    block=re.sub(r'\*\*(.*?)\*\*',r'<b>\1</b>',block)
    block=block.replace('  \n','<br/>').replace('\n- ','<br/>• ')
    if block.startswith('- '): block='• '+block[2:]
    story.append(Paragraph(block,styles[style]))
def footer(c,d):
    c.setStrokeColor(HexColor('#c2d3e4'));c.line(42,39,A4[0]-42,39)
    c.setFont('CVSans',7.5);c.setFillColor(HexColor('#586f84'))
    c.drawString(42,26,'Selected academic CV | September 2026');c.drawRightString(A4[0]-42,26,str(d.page))
SimpleDocTemplate(str(root/'static/cv.pdf'),pagesize=A4,rightMargin=42,leftMargin=42,topMargin=30,bottomMargin=50,title='Bowen Wang - Curriculum Vitae',author='Bowen Wang').build(story,onFirstPage=footer,onLaterPages=footer)
