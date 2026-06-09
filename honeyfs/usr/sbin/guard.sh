#!/bin/sh

#brief: check the davinci process exist or not.
#return: 1:davinci quit 0:davinci exist
is_davinci_quit()
{
	DAVINCI_ST=`ps | awk '$NF ~ /.*davinci$/ {print $1}'`
	if [ "${DAVINCI_ST}" = "" ]; then
		return 1;
	else
		return 0;
	fi
}

sleep 300
loop=0
check_times=3
app_not_found=0

# loop test 15 seconds
while [ $((loop++)) -lt $check_times ]
do
	sleep 3
	is_davinci_quit;
	if [ $? -eq 1 ]; then
		app_not_found=$((app_not_found + 1))
	fi
done

if [ $app_not_found -eq $check_times ]; then
	set_sysflag -w
	if [ $? -eq 0 ]; then
		echo "davinci not found and watchdog not initialized! auto reboot system!"
		echo "begin to set enter minisys flag~~"
		set_sysflag -m 1
		reboot
	fi
fi

