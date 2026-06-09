#! /bin/sh
#
# Usage: umount_ubifs_prt.sh [mount_point] [ubi_num]
# Example: umount_ubifs_prt.sh /dav 1 to umount /dev/mtd13
#

if [ $# != 2 ]
then
	echo "Usage: umount_ubifs_prt.sh [mount_point] [ubi_num]"
	echo "Example: umount_ubifs_prt.sh /dav 1 to umount /dev/mtd13"
	exit 0
fi

prt_dev_node="/dev/ubi${2}_0"

if [ -e ${prt_dev_node} ]
then
	/bin/umount $1
	/usr/sbin/ubidetach /dev/ubi_ctrl -d $2
fi

exit 0