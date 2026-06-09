#!/bin/sh

#Install Audio module
#default_sfreq=1 means default sampling freq is 48KHz
insmod ./snd-soc-ambarella-i2s.ko default_sfreq=1
insmod ./snd-soc-ambdummy.ko
insmod ./snd-soc-dummy.ko

tar zxf /dav/alsa-lib.tar.gz -C /tmp

mkdir -p /dev/snd
mknod -m 666 /dev/snd/controlC0 c 116 0
mknod -m 666 /dev/snd/pcmC0D0c c 116 24
mknod -m 666 /dev/snd/pcmC0D0p c 116 16
