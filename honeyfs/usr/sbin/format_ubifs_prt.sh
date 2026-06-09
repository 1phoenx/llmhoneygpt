#! /bin/sh
#
# Usage: format_ubifs_prt.sh [mtd_num] [ubi_num] [ubi_vol_name]
# Example: format_ubifs_prt.sh 13 1 app_pri
#

if [ $# != 3 ]
then
	echo "Usage: format_ubifs_prt.sh [mtd_num] [ubi_num] [ubi_vol_name]"
	echo "Example: format_ubifs_prt.sh 13 1 app_pri"
	exit 0
fi

mtd_dev_node="/dev/mtd${1}"
ubi_dev_node="/dev/ubi${2}"
prt_dev_node="/dev/ubi${2}_0"

/usr/sbin/ubiformat ${mtd_dev_node} -s 512 -O 512 -y
/usr/sbin/ubiattach -m $1 -d $2 /dev/ubi_ctrl
if [ "$?" = "0" ]
then
	loop=0
	while [ "$((loop++))" -lt "3" ]
	do
		/bin/echo "waiting for ${ubi_dev_node}."
		if [ -e ${ubi_dev_node} ]
		then
			break
		fi
		/bin/sleep 1
	done
else
	echo "ubiattach -m $1 -d $2 /dev/ubi_ctrl failed!"
	exit 1
fi

/usr/sbin/ubimkvol ${ubi_dev_node} -N $3 -m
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
	echo "ubimkvol ${ubi_dev_node} -N $3 -m failed!"
	exit 1
fi

exit 0