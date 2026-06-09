<ul class="tabs" id="tabStorage">
    <li><a name="aRecordPlan" href="javascript:ia(RecordPlan).update();"></a></li>
    <li><a name="aHardDisk" href="javascript:ia(DiskInfo).update()"></a></li>
    <li><a href="javascript:ia(NAS).update()">NAS</a></li>
    <li><a name="aCapturePlan" href="javascript:ia(CapturePlan).update();"></a></li>
</ul>
<div class="panes">
    <div class="pane" id="recordPlan">
        <div class="subparamswhite">
	        <span class="firstspan"><label id='laPreRecordTime' name='laPreRecordTime'></label></span>
	        <span>
                <select name="PreRecordTime" id="PreRecordTime" class="selectwidth">
                    <option value="0" name='PreRecordTimeOpt1'></option>
                    <option value="5" name='PreRecordTimeOpt2'></option>
                    <option value="10" name='PreRecordTimeOpt3'></option>
                    <option value="15" name='PreRecordTimeOpt4'></option>
                    <option value="20" name='PreRecordTimeOpt5'></option>
                    <option value="25" name='PreRecordTimeOpt6'></option>
                    <option value="30" name='PreRecordTimeOpt7'></option>
                    <option value="2147483647" id='PreRecordTimeOpt8' name='PreRecordTimeOpt8'></option>
                </select>
	        </span>
	    </div>
	    <div class="subparamsgray">
	        <span class="firstspan"><label id='laRecordTime' name='laRecordTime'></label></span>
            <span>
                <select id="RecordTime" class="selectwidth">
                    <option value="5" name='PreRecordTimeOpt2'></option>
                    <option value="10" name='PreRecordTimeOpt3'></option>
                    <option value="30" name='PreRecordTimeOpt7'></option>
                    <option value="60" name='RecordTimeOpt1'></option>
                    <option value="120" name='RecordTimeOpt2'></option>
                    <option value="300" name='RecordTimeOpt3'></option>
                    <option value="600" name='RecordTimeOpt4'></option>
                </select>
	        </span>		
	    </div>
        <div class="subparamswhite displaynone">
	        <span class="firstspan"><label id='laRedundancyRec' name='laRedundancyRec'></label></span>
	        <span>
                <select name="RedundancyRec" id="RedundancyRec" class="selectwidth" disabled="disabled">
                    <option value="false" name='RedundancyRecOpt1'></option>
                    <option value="true" name='RedundancyRecOpt2'></option>
                </select>
	        </span>
	    </div>
        <div id="divRecordOverWrite" class="subparamswhite displaynone">
	    <span class="firstspan"><label name='laRecordOverWrite'></label></span>
		<span>
		    <select id="RecordOverWrite" class="selectwidth">
			    <option value="false" name='RedundancyRecOpt1'></option>
			    <option value="true" name='RedundancyRecOpt2'></option>
			</select>
		</span>
	</div>
	    <div class="subparamsgray displaynone">
	        <span class="firstspan"><label id='laAudioRec' name='laAudioRec'></label></span>
            <span>
                <select name="AudioRec" id="AudioRec" class="selectwidth" disabled="disabled">
                    <option value="false" name='RedundancyRecOpt1'></option>
                    <option value="true" name='RedundancyRecOpt2'></option>
                </select>
	        </span>		
	    </div>
        <div class="subparamswhite displaynone">
	        <span class="firstspan"><label id="geRecorderDuration" name="geRecorderDuration"></label></span>
	        <span>
                <input name="RecorderDuration" type="text" maxlength="3" id="RecorderDuration" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'geRecorderDuration','geRecorderDuration',0,30)" onkeydown="CheckKeyDown(event)" disabled="disabled"/>
	        </span>	
	    </div>
	    <div id="divRecordStreamType" class="subparamswhite displaynone">
			<span class="firstspan"><label name="laRecordingStream"></label></span>
			<span>
				<select id="selStreamType" class="selectwidth" onchange="">
					<option value="101" name="streamTypeOpt1"></option>
					<option value="102" name="streamTypeOpt2"></option>
				</select>
			</span>
		</div>
        <div class="subparamsgray margintop26">
	        <input type="checkbox" class="checkbox" name="EnableRecordPlan" id="EnableRecordPlan" onclick="EnableRecording()"/>
	        <label id="laEnableRecordPlan" name="laEnableRecordPlan"></label>
	    </div>
	    <div class="recordschedulebtn">  
	        <input id="recordScheduleEditBtn" name="laEdit" type="button" class="savebtn" onclick="EditRecordSchedule()"/>	
	    </div>	
	    <div class="paddingleft10 recordschedulecanvas" id="recordplanCanvas">
            <canvas id="myCanvas" width="670" height="280"></canvas>
        </div>
        <div id="scheduleplan" class="displaynone"></div>
    </div> 
    <div class="pane">
		<div class="subparamsgray">
			<span class="left"><label id="laDiskTitle" name="laDiskTitle"></label></span>
			<span class="right marginright10"><input type="button" class="button" id="formatDisk" name="formatDisk" onclick="FormatSelDisk()"></span>
		</div>
		<div class="bgeaeaea height25 lineheight25">
			<span class="paddingleft5 inlineblock width85 left">
				<input class="checkbox" type="checkbox" id="selAllDisk">&nbsp;
				<label id="laDiskNumer" name="laDiskNumer"></label>
			</span>
			<span class="inlineblock width92 left"><label id="laCapacity" name="laCapacity"></label></span>
			<span class="inlineblock width92 left"><label id="laFreeSpace" name="laFreeSpace"></label></span>
			<span class="inlineblock width92 left"><label id="laState" name="laState"></label></span>
			<span class="inlineblock width92 left"><label id="laType" name="laType"></label></span>
			<span class="inlineblock width92 left"><label id="laProperty" name="laAttribute"></label></span>
			<span class="inlineblock width92 left"><label id="laProcess" name="laProcess"></label></span>
		</div>
		<div id="storageDecList"></div>
        <div id="divQuotaParam" class="displaynone">
        	<div class="mainparams margintop26">
        	<label name="laHDDQuota"></label>
            </div>
            <div class="subparamswhite margintop10">
                <span class="firstspan">
                    <label name="laImgCapacity"></label>
                </span>
                <span>
                    <input id="inImgCapacity" class="inputwidth" type="text" name="inImgCapacity" disabled />
                </span>
            </div>
            <div class="subparamsgray">
                <span class="firstspan">
                    <label name="laImgFreeSpace"></label>
                </span>
                <span>
                    <input id="inImgFreeSpace" class="inputwidth" type="text" name="inImgFreeSpace" disabled />
                </span>
            </div>
            <div class="subparamswhite">
                <span class="firstspan">
                    <label name="laRecordCapacity"></label>
                </span>
                <span>
                    <input id="inRecordCapacity" class="inputwidth" type="text" name="inRecordCapacity" disabled />
                </span>
            </div>
            <div class="subparamsgray">
                <span class="firstspan">
                    <label name="laRecordFreeSpace"></label>
                </span>
                <span>
                    <input id="inRecordFreeSpace" class="inputwidth" type="text" name="inRecordFreeSpace" disabled />
                </span>
            </div>
            <div class="subparamswhite">
                <span class="firstspan"><label name="laCapturePercent"></label></span>
                <span>
                    <input id="inCapturePercent" class="inputwidth" type="text" name="inCapturePercent" maxlength="3" onkeydown="CheckKeyDown(event)" onblur="CheackServerIDIntNum(this.value,'CapturePercentTips','laCapturePercent',0,100)"/>%
                </span>
                <span id="CapturePercentTips"></span>	
            </div>
            <div class="subparamsgray">
                <span class="firstspan"><label name="laRecordPercent"></label></span>
                <span>
                    <input id="inRecordPercent" class="inputwidth" type="text" name="inRecordPercent" maxlength="3" onkeydown="CheckKeyDown(event)" onblur="CheackServerIDIntNum(this.value,'RecordPercentTips','laRecordPercent',0,100)"/>%
                </span>	
                <span id="RecordPercentTips"></span>
            </div>
        </div>
    </div>
    <div class="pane" id="nas">
        <div class="nasline bgeaeaea lineheight25">
            <span class="nasrow"><label id="laDiskNo" name="laDiskNumer"></label></span>
			<span class="nasrow"><label id="laNasType" name="laType"></label></span>
			<span class="nasrow"><label name="laServerAdd"></label></span>
			<span class="nasrow"><label id="laFilePath" name="laFilePath"></label></span>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow"><label>1</label></span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100" /></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">2</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">3</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">4</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">5</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">6</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">7</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
        <div class="nas">
            <div class="nasline">
                <span class="nasrow">8</span><span class="nasrow">NAS</span><span class="nasrow"></span><span class="nasrow"></span>
            </div>
            <div class="nastwoline displaynone"><span class="nasfirstspan"><label name="laNasMountType"/></span><span><select class="width100"><option value="NFS">NFS</option><option value="SMB/CIFS">SMB/CIFS</option></select></span><span class="nassecondspan"><label name="geUserName"/></span><span><input type="text" class="width100" maxlength="32"/></span><span class="nassecondspan"><label name="gePassword"/></span><span><input type="password" maxlength="16" class="width100"/></span></div>
        </div>
    </div>
    <div class="pane" id="CapturePlan">
    	<div class="mainparams">
			<label id="laTimingCapture" name="laTimingCapture"></label>
        </div>
        <div class="subparamswhite margintop10">
            <input id="IsUseTimingCapture" class="checkbox" type="checkbox" onclick="EnableTimingCapture()"/>&nbsp;
            <label id="laUseTimingCapture" name="laUseTimingCapture"></label>
        </div>
        <div class="subparamsgray">
            <span class="firstspan">
                <label name="laPictureCodecType"></label>
            </span>
            <span>
                <select id="selectTimingPictureCodecType" class="selectwidth"></select>	  
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan">
                <label name="laVideoResolution"></label>
            </span>
            <span>
                <select id="selectTimingPictureResolution" class="selectwidth"></select>
            </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan">
                <label name="laPictureQuality"></label>
            </span>
            <span>
                <select id="selectTimingPictureQuality" class="selectwidth"></select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan">
                <label name="laCaptureInterval"></label>
            </span>
            <span>
                <input id="inputTimingCaptureInterval" type="text" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'spanTimingCaptureIntervalTips','laCaptureInterval',g_iTimingIntervalMinTmp, g_iTimingIntervalMaxTmp,$('#selectTimingTimeUnit').find('option:selected').text())" onkeydown="CheckKeyDown(event)"/>
                <select id="selectTimingTimeUnit" class="width100" onChange="changeTimingUnit(this)">
                    <option value="0" name="optionMillisecond"></option>
                    <option value="1" name="optionSecond"></option>
                    <option value="2" name="optionMinute"></option>
                    <option value="3" name="optionHour"></option>
                    <option value="4" name="laDay"></option>
                </select>		
            </span>	  
            <span id="spanTimingCaptureIntervalTips"></span>
        </div>
		<div class="margintop10">
			<div id="divScheduleEditBtn" class="schedulebtn">
				<input id="ScheduleEditBtn" name="laEdit" type="button" class="savebtn" onclick="EditSchedule()"/>
			</div>
			<div id="divEventCanvas" class="schedulecanvas">
				<canvas id="ScheduleCanvas" width="520" height="285"></canvas>
			</div>
		</div>
		<div id="TimeScheduleEdit" class="displaynone"></div>
        <!--<div class="subparamsgray displaynone" id="dvCaptureNum">
            <span class="firstspan">
                <label name="laCaptureNum"></label>
            </span>
            <span>
                <input type="text" id="inCaptureNum" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'spTimingCaptureNumTips','laCaptureNum',g_iTimingCaptureNumMin,g_iTimingCaptureNumMax)"/>
            </span>
            <span id="spTimingCaptureNumTips"></span>
        </div>-->
        <div class="mainparams margintop26">
            <label id="laEventCapture" name="laEventCapture"></label>
        </div>
        <div class="subparamswhite margintop10">
            <input id="IsUseEventCapture" class="checkbox" type="checkbox" onclick="EnableEventCapture()"/>&nbsp;
            <label id="laUseEventCapture" name="laUseEventCapture"></label>
        </div>
        <div class="subparamsgray">
            <span class="firstspan">
                <label id="laPictureCodecType" name="laPictureCodecType"></label>
            </span>
            <span>
                <select id="selectEventPictureCodecType" class="selectwidth"></select>	  
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan">
                <label name="laVideoResolution"></label>
            </span>
            <span>
                <select id="selectEventPictureResolution" class="selectwidth"/>
                </select>
            </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan">
                <label id="laPictureQuality" name="laPictureQuality"></label>
            </span>
            <span>
                <select id="selectEventPictureQuality" class="selectwidth"/></select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan">
                <label id="laCaptureInterval" name="laCaptureInterval"></label>
            </span>
            <span>
                <input id="inputEventCaptureInterval" type="text" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'spanEventCaptureIntervalTips','laCaptureInterval',g_iEventIntervalMinTmp,g_iEventIntervalMaxTmp, $('#selectEventTimeUnit').find('option:selected').text())" onkeydown="CheckKeyDown(event)"/>
                <select id="selectEventTimeUnit" class="width100" onChange="changeEventUnit(this)">
                    <option value="0" id="optionMillisecond" name="optionMillisecond"></option>
                    <option value="1" id="optionSecond" name="optionSecond"></option>
                </select>			
            </span>  
            <span id="spanEventCaptureIntervalTips"></span>
        </div>
        <div class="subparamsgray displaynone" id="dvCaptureNum">
            <span class="firstspan">
                <label id="c" name="laCaptureNum"></label>
            </span>
            <span>
                <input type="text" id="inCaptureNum" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'spEventCaptureNumTips','laCaptureNum',g_iEventCaptureNumMin,g_iEventCaptureNumMax)"/>
            </span>
            <span id="spEventCaptureNumTips"></span>
        </div>
    </div> <!--end capture-->
</div>

<div id="editText" class="nasedittext">
  <input type="text" id="inputText" maxlength="128">
</div> 
