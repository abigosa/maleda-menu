#!/usr/bin/env python3
"""Make printable Maleda table QR cards.

Usage:  python3 tools/qr_cards.py --tables 10 [--url https://maleda-menu.gosadimabonki.workers.dev] [--out qr-cards]
Adding tables later: run again with a bigger --tables number and print only the new cards.
Needs: pip install qrcode pillow
"""
import argparse, os
import qrcode
from qrcode.constants import ERROR_CORRECT_Q
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
A = lambda f: os.path.join(HERE, "assets", f)
MAROON, MAROON_D, MUSTARD, CREAM, GREEN = (110, 26, 20), (74, 15, 11), (242, 179, 61), (251, 241, 222), (31, 90, 67)
W, H = 1240, 1748  # A6 portrait at 300 dpi

def font(name, size): return ImageFont.truetype(A(name), size)

def tibeb(d, y, h):
    s = h  # triangle width
    d.rectangle([0, y, W, y + h], fill=MAROON)
    x, i = 0, 0
    while x < W:
        col = MUSTARD if i % 2 == 0 else GREEN
        pts = [(x, y + h), (x + s / 2, y), (x + s, y + h)] if i % 2 == 0 else [(x, y), (x + s / 2, y + h), (x + s, y)]
        d.polygon(pts, fill=col)
        x += s / 2; i += 1

def center(d, y, text, f, fill):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)

def card(url, big, label, sub):
    im = Image.new("RGB", (W, H), MAROON)
    d = ImageDraw.Draw(im)
    tibeb(d, 0, 56); tibeb(d, H - 56, 56)
    logo = Image.open(A("logo.png")).convert("RGBA")
    lw = 760; logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    im.paste(logo, ((W - lw) // 2, 110), logo)
    y = 110 + logo.height + 50
    center(d, y, "SCAN TO ORDER", font("RobotoSlab-Bold.ttf", 104), MUSTARD); y += 128
    center(d, y, "Scan & order on WhatsApp  ·  ይዘዙ  ·  Agiza hapa", font("NotoSerifEthiopic-Bold.ttf", 34), CREAM); y += 76
    q = qrcode.QRCode(error_correction=ERROR_CORRECT_Q, border=2, box_size=20)
    q.add_data(url); q.make(fit=True)
    qi = q.make_image(fill_color=MAROON_D, back_color=CREAM).convert("RGB").resize((640, 640), Image.NEAREST)
    box = 700; bx = (W - box) // 2
    d.rounded_rectangle([bx - 14, y - 14, bx + box + 14, y + box + 14], 56, fill=MUSTARD)
    d.rounded_rectangle([bx, y, bx + box, y + box], 44, fill=CREAM)
    im.paste(qi, (bx + 30, y + 30)); y += box + 56
    center(d, y, label, font("Inter-SemiBold.otf", 36), CREAM); y += 50
    center(d, y, big, font("RobotoSlab-Bold.ttf", 150 if len(big) <= 3 else 92), MUSTARD); y += 180 if len(big) <= 3 else 120
    center(d, H - 56 - 86, sub, font("Inter-SemiBold.otf", 32), CREAM)
    return im

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tables", type=int, default=10)
    ap.add_argument("--start", type=int, default=1, help="first table number (to print only new tables)")
    ap.add_argument("--url", default="https://maleda-menu.gosadimabonki.workers.dev")
    ap.add_argument("--out", default="qr-cards")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    sub = "Pay cash at the counter or M-Pesa 0182 148 997"
    cards = []
    for n in range(a.start, a.tables + 1):
        c = card(f"{a.url}/?t={n}", f"{n:02d}", "TABLE", sub); c.save(os.path.join(a.out, f"table-{n:02d}.png"), dpi=(300, 300)); cards.append(c)
    t = card(f"{a.url}/?t=takeaway", "TAKEAWAY", "DELIVERY & PICK-UP", sub); t.save(os.path.join(a.out, "takeaway.png"), dpi=(300, 300)); cards.append(t)
    # A4 sheets, 4 cards each, with thin cut guides
    pages = []
    for i in range(0, len(cards), 4):
        pg = Image.new("RGB", (2480, 3508), "white"); dr = ImageDraw.Draw(pg)
        for j, c in enumerate(cards[i:i + 4]):
            pg.paste(c, (j % 2 * W, j // 2 * H))
        dr.line([(W, 0), (W, 3508)], fill=(200, 200, 200), width=2); dr.line([(0, H), (2480, H)], fill=(200, 200, 200), width=2)
        pages.append(pg)
    pdf = os.path.join(a.out, "maleda-qr-cards-A4.pdf")
    pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=300)
    print(f"wrote {len(cards)} cards and {pdf}")

if __name__ == "__main__":
    main()
