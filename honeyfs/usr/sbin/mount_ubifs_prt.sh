#! /bin/sh
#
# Usage: mount_ubifs_prt.sh [mtd_num] [ubi_num] [mount_point]
# Example: mount_ubifs_prt.sh 13 1 /dav
#

if [ $# != 3 ]
then
	echo "Usage: mount_ubifs_prt.sh [mtd_num] [ubi_num] [mount_point]"
	echo "Example: mount_ubifs_prt.sh 13 1 /dav"
	exit 0
fi

prt_dev_node="/dev/ubi${2}_0"

/usr/sbin/ubiattach -m $1 -d $2 /dev/ubi_ctrl
if [ "$?" = "0" ]
then
	loop=0
	while [ "$((loop++))" -lt "3" ]
	do
		/bin/echo "waiting for ${prt_dev_node}."
		if [ -e ${prt_dev_node} ]
		then
			break
		fi
		/bin/sleep 1
	done
else
	echo "ubiattach -m $1 -d $2 /dev/ubi_ctrl failed!"
	exit 1
fi

/bin/mount -t ubifs ${prt_dev_node} $3
if [ "$?" = "0" ]
then
	exit 0
else
	/bin/umount $3
	/usr/sbin/ubidetach /dev/ubi_ctrl -d $2
	exit 1
fi