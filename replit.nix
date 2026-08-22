{pkgs}: {
  deps = [
    pkgs.chromium
    pkgs.fontconfig
    pkgs.cairo
    pkgs.pango
    pkgs.libxkbcommon
    pkgs.alsa-lib
    pkgs.mesa
    pkgs.libdrm
    pkgs.expat
    pkgs.xorg.libxcb
    pkgs.xorg.libXrandr
    pkgs.xorg.libXfixes
    pkgs.xorg.libXext
    pkgs.xorg.libXdamage
    pkgs.xorg.libXcomposite
    pkgs.xorg.libX11
    pkgs.cups
    pkgs.atk
    pkgs.dbus
    pkgs.nspr
    pkgs.nss
    pkgs.glib
  ];
}
