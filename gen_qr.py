import qrcode
from qrcode.constants import ERROR_CORRECT_H

qr = qrcode.QRCode(
    version=None,
    error_correction=ERROR_CORRECT_H,
    box_size=24,
    border=4,
)
qr.add_data("https://www.rudraglobe.in")
qr.make(fit=True)

# Rudra Globe blue (rblue) modules on off-white base
img = qr.make_image(fill_color="#1A4073", back_color="#FFFFFF").convert("RGB")
img.save("/app/rudraglobe-qr.png")
print("Saved", img.size)
