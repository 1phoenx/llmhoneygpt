ifconfig eth0 up 
ifconfig lo 127.0.0.1

#上层应用起来之前先删掉默认网关
route del default

cd /dav
tar -zxf davinci.tar.gz -C /home
cp pppoed execSystemCmd da_info /bin
cp check_config /bin
cp ambarella_eth_debug.ko /bin
#单独拷贝t1 避免DE球机没有t1 导致da_info丢失
cp t1 /bin

tar -zxf certs.tar.gz  -C /home
tar -zxf driver.tar.gz -C /home
tar -zxf idsp.tar.gz   -C /etc
tar -zxf sound.tar.gz -C /home
#解压全球眼资源
#tar -zxf dvrCmd.tar.gz -C /bin

mv /home/mt9t002.ko /home/ar0330.ko

cd /etc/idsp/sensors
mv mt9t002_01_3D.bin ar0330_01_3D.bin
mv mt9t002_02_3D.bin ar0330_02_3D.bin
mv mt9t002_03_3D.bin ar0330_03_3D.bin
mv mt9t002_04_3D.bin ar0330_04_3D.bin

cd -

mkdir /var/run
mkdir /var/run/wpa_supplicant

insmod gdmak.ko

rm -f /home/pidfile
# load kernel modules in /home
cd /home
insmod dsp.ko
insmod imgproc.ko
insmod vout.ko
insmod vin.ko
insmod iav.ko
insmod uart232.ko
insmod ambtve.ko # CVBS output
insmod ambdbus.ko # DBus-All DBus-LCD
#insmod ambhdmi.ko # HDMI output
insmod ambad.ko # amba debug module
# create device nodes
/bin/mknod -m 666 /dev/iav c 248 0
/bin/mknod -m 666 /dev/ucode c 248 1
/bin/mknod -m 666 /dev/overlay c 248 2
/bin/mknod -m 666 /dev/amb_gadget c 248 128
/bin/mknod -m 666 /dev/ambac c 248 144
/bin/mknod -m 666 /dev/ambad c 248 248
/bin/mknod -m 666 /dev/dsplog c 248 249
# load dsp code
chmod +x ./load_ucode
./load_ucode .
chmod +x ./load_audio_drv.sh ./load_audio_dummy_drv.sh

# create symbolic links
cd /bin
chmod +x /bin/da_info

ln -s /bin/da_info prtHardInfo
ln -s /bin/da_info dspStatus
ln -s /bin/da_info taskShow
ln -s /bin/da_info getIp
ln -s /bin/da_info setIp
ln -s /bin/da_info setGateway
ln -s /bin/da_info resetPasswd
ln -s /bin/da_info resetParam
ln -s /bin/da_info setMtu
ln -s /bin/da_info getMtu
ln -s /bin/da_info outputOpen
ln -s /bin/da_info outputClose
ln -s /bin/da_info setPacketType
ln -s /bin/da_info getPacketType
ln -s /bin/da_info setDebug
ln -s /bin/da_info getDebug
ln -s /bin/da_info debugLog
ln -s /bin/da_info check_rs232
ln -s /bin/da_info dm365
ln -s /bin/da_info setV6ip
ln -s /bin/da_info setRtcpStatus
ln -s /bin/da_info getRtcpStatus
ln -s /bin/da_info setFanMode
ln -s /bin/da_info getFanMode
ln -s /bin/da_info setTempCtrlMode
ln -s /bin/da_info getTempCtrlMode
ln -s /bin/da_info setIrcmd
ln -s /bin/da_info getIrstate
ln -s /bin/da_info getMcuInfo
ln -s /bin/da_info irisputOpen
ln -s /bin/da_info irisputClose
ln -s /bin/da_info motionTest
ln -s /bin/da_info printPart
ln -s /bin/da_info IPZOOMDebug
ln -s /bin/da_info camCmd
ln -s /bin/da_info setFtpService
ln -s /bin/da_info setLowDelayMode
ln -s /bin/da_info getLowDelayMode
ln -s /bin/da_info gdbcfg
ln -s /bin/da_info setAgingMode
ln -s /bin/da_info getAgingMode
ln -s /bin/da_info getAgingTime
ln -s /bin/da_info setAgingTime
ln -s /bin/da_info agingTest
ln -s /bin/da_info getMcuStateInfo
ln -s /bin/da_info getQP
ln -s /bin/da_info setQP
ln -s /bin/da_info sdDataCheck
ln -s /bin/da_info setZoomMinLimit
ln -s /bin/da_info getZoomMinLimit
ln -s /bin/da_info getNetConnInfo
ln -s /bin/da_info getRtspVer
ln -s /bin/da_info getPreviewVer

ln -s /bin/da_info showKey
ln -s /bin/da_info showServer
ln -s /bin/da_info showUpnp
ln -s /bin/da_info showStatus
ln -s /bin/da_info showDefence
ln -s /bin/da_info setLBS
ln -s /bin/da_info setAlarm
ln -s /bin/da_info setUpgradeTime
ln -s /bin/da_info cloudService
ln -s /bin/da_info setWlan
ln -s /bin/da_info setSerial485Status

cp /dav/libsqlite3.so /lib
chmod 777 /lib/libsqlite3.so


cd /home
#echo 2 > /proc/cpu/alignment
rm pidfile -rf
rm core* -rf

#应用中使用的接到符号为rtc,而内核实际创建为rtc0
ln -s /dev/rtc0 /dev/rtc

#echo 2 > /proc/sys/vm/overcommit_memory
#echo 90 > /proc/sys/vm/overcommit_ratio

echo 1 > /proc/sys/vm/dirty_ratio
echo 1 > /proc/sys/vm/dirty_background_ratio
#脏数据驻留内存时间, 单位:1/100秒
echo 100 > /proc/sys/vm/dirty_expire_centisecs
#pdflush进程运行间隔时间, 单位:1/100秒
echo 50 > /proc/sys/vm/dirty_writeback_centisecs
echo 2048 > /proc/sys/vm/min_free_kbytes

#davinci进程的当前工作路径不在dav,保证davinci退出时卸载flash成功
cd /home



/bin/check_config
sleep 2
/bin/pppoed &
/bin/execSystemCmd &

check_rs232

chmod +x /home/davinci

chmod +x /dav/recover_mtd
/dav/recover_mtd

if [ -f "/home/usage232" ]; then
  tar -zx -f /dav/IEfile.tar.gz -C /home
  echo "IEfile uncompressed."
	/home/davinci
else
	/home/davinci&
fi

tar -zx -f /dav/IEfile.tar.gz -C /home
echo "IEfile uncompressed."

sleep 10
rm -rf /home/davinci
