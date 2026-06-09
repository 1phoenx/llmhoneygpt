<ul id="tabAudioAndVideo" class="tabs">
    <li><a id="aVideo" name="aVideo" href="javascript:ia(Video).update();"></a></li>
	<li><a id="aAudio" name="aAudio" href="javascript:ia(Audio).update();"></a></li>
    <li><a id="" href="javascript:ia(Roi).update();">ROI</a></li>
</ul>
<div class="panes panewidth" id="divAudioAndVideo">
    <div id="divVideo" class="pane">
	    <div id='InputResolution_tr' class="subparamswhite displaynone">
            <span class="firstspan"><label id="laInputResolution" name="laInputResolution"></label></span>
            <span><input id="InputResolution" type="text" class="inputwidth" disabled="disabled" /></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laStreamType"></label></span>
            <span>
		        <select id="StreamTypeIn" class="selectwidth" onchange="jump_VideoStream(this.value)">
                    <option value="01" name="StreamTypeInOpt1"></option>
                    <option value="02" name="StreamTypeInOpt2"></option>
                </select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="trVideoType"></label></span>
            <span>
		        <select id="StreamType" class="selectwidth">
                    <option value="0" id="StreamTypeOpt1" name="StreamTypeOpt1"></option>
                    <option value="1" id="StreamTypeOpt2" name="StreamTypeOpt2"></option>
                </select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laVideoResolution"></label></span>
            <span>
		        <select id="videoResolution" class="selectwidth">
			        <option value="0" >DCIF</option>
			        <option value="1" >CIF</option>
			        <option value="2" >QCIF</option>
			        <option value="3" >4CIF</option>
			        <option value="4" >2CIF</option>
			        <option value="16" >640*480</option>
			        <option value="17" >1600*1200</option>
			        <option value="18" >800*600</option>
			        <option value="19" >1280*720</option>
			        <option value="20" >1600*900</option>
			        <option value="21" >1280*960</option>
                </select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laVideoQualityControlType" name="laVideoQualityControlType"></label></span>
            <span>
		        <select id="videoQualityControlType" class="selectwidth" onchange="ChangeBirateType()">
                    <option value="vbr" id="videoQualityControlTypeOpt1" name="videoQualityControlTypeOpt1"></option>
                    <option value="cbr" id="videoQualityControlTypeOpt2" name="videoQualityControlTypeOpt2"></option>
                </select>
            </span>
        </div>
	    <div class="subparamswhite">
            <span class="firstspan"><label id="lafixedQuality" name="lafixedQuality"></label></span>
            <span>
		        <select id="fixedQuality" class="selectwidth">
			        <option value="90" id="fixedQualityOpt1" name="fixedQualityOpt1"></option>
			        <option value="75" id="fixedQualityOpt2" name="fixedQualityOpt2"></option>
			        <option value="60" id="fixedQualityOpt3" name="fixedQualityOpt3"></option>
			        <option value="45" id="fixedQualityOpt4" name="fixedQualityOpt4"></option>
			        <option value="30" id="fixedQualityOpt5" name="fixedQualityOpt5"></option>
			        <option value="20" id="fixedQualityOpt6" name="fixedQualityOpt6"></option>
                </select>
            </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laVideoFrameRate" name="laVideoFrameRate"></label></span>
            <span>
		        <select id="maxFrameRate" class="selectwidth">
			        <option value="0" id="maxFrameRateOpt1" name="maxFrameRateOpt1"></option>
					<option value="1" >1/16</option>
					<option value="2" >1/8</option>
					<option value="3" >1/4</option>
					<option value="4" >1/2</option>
					<option value="5" >1</option>
					<option value="6" >2</option>
					<option value="7" >4</option>
					<option value="8" >6</option>
					<option value="9" >8</option>
					<option value="10" >10</option>
					<option value="11" >12</option>
					<option value="12" >16</option>
					<option value="13" >20</option>
					<option value="14" >15</option>
					<option value="15" >18</option>
					<option value="16" >22</option>
                </select>&nbsp;fps
            </span>
        </div>   
        <div class="subparamswhite">
            <span class="firstspan"><label id="laconstantBitRate" name="laconstantBitRate"></label></span>
            <span>
                <input id="constantBitRate" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="5" />&nbsp;Kbps
		    </span>
            <span id="MaxBitRatetips"></span>
        </div>
	    <div class="subparamswhite">
            <span class="firstspan"><label name="laVideoCodeType"></label></span>
            <span>
		        <select id="videoCodecType" class="selectwidth" onchange="ia(Video).changeVideoCodeType();">
			        <option value="H.264" >H.264</option>
                </select>
            </span>
        </div>
        <div id="CodecComplexity_tr" class="subparamswhite displaynone">
            <span class="firstspan"><label name="laCodecComplexity"></label></span>
            <span>
		        <select id="selectCodecComplexity" class="selectwidth">
		            <option name="optionQuality1" value="Baseline"></option>
			        <option name="optionQuality2" value="Main"></option>
			        <option name="optionQuality3" value="High"></option>
                </select>
            </span>
        </div>	  
        <div class="subparamswhite displaynone">
            <span class="firstspan"><label id="laIntervalBPFrame" name="laIntervalBPFrame"></label></span>
            <span>
		        <select id="IntervalBPFrame" class="selectwidth">
                    <option value="0" >BBP</option>
                    <option value="2" >P</option>
                </select>
            </span>
        </div>   
        <div id="IntervalFrameI_tr" class="subparamswhite displaynone">
            <span class="firstspan"><label id="laIntervalFrameI" name="laIntervalFrameI"></label></span>
            <span>
			    <input type="text" id="IntervalFrameI" class="inputwidth" onBlur="CheackServerIDIntNum(this.value,'IntervalFrameItips','laIntervalFrameI',g_iMinIntervalFrameI, g_iMaxIntervalFrameI)" maxlength="3" value="100" />
		    </span>
            <span id="IntervalFrameItips"></span>
        </div>
        <div id="divDecodeMode" class="subparamswhite displaynone">
            <span class="firstspan"><label name="laDecodeMode"></label></span>
            <span>
		        <select id="selDecodeMode" class="selectwidth">
                    <option name="laSoftware" value="software" ></option>
                    <option name="laHardware" value="hardware" ></option>
                </select>
            </span>
        </div> 
        <div id="divMountType" class="subparamswhite displaynone">
            <span class="firstspan"><label name="laMountType"></label></span>
            <span>
		        <select id="selMountType" class="selectwidth">
                    <option name="laWall" value="0"></option>
                    <option name="laCelling" value="1"></option>
					<option name="laFloor" value="2"></option>
                </select>
            </span>
        </div>
        <div id="divSVC" class="subparamswhite displaynone">
            <span class="firstspan"><label name="">SVC</label></span>
            <span>
		        <select id="selSVC" class="selectwidth">
                    <option name="laToOpen" value="true"></option>
                    <option name="laClose" value="false"></option>
                </select>
            </span>
        </div>
		<div id="divSmooth" class="subparamswhite displaynone">
			<span class="firstspan left"><label name="laSmooth"></label></span>
			<span class="left inputwidth" style="padding-left: 3px;">
				<div id="divSmoothSlider" class="slider inputwidth"/>
			</span>
			<span style="padding-left: 235px;">[&nbsp;<label name="Clear"></label>&lt;-&gt;<label name="Smooth"></label>&nbsp;]</span>
		</div>
    </div>
  
    <div class="pane" id="divAudio">
	    <div id="divAudioCompressionType" class="subparamswhite displaynone">
	        <span class="firstspan"><label id="laAudioEncoding" name="laAudioEncoding"></label></span>
	        <span>
	            <select id="selectAudioCompressionType" class="selectwidth">
		            <option value="G.711ulaw">G.711ulaw</option>
		            <option value="G.711alaw">G.711alaw</option>
		            <option value="G.726">G.726</option>
		        </select>
	        </span>	  
	    </div>
        <div id="divBitRate" class="subparamsgray displaynone">
	        <span class="firstspan"><label name="laAudioBitRate"></label></span>
	  	    <span>
		        <select id="selBitRate" class="selectwidth"></select>
		    </span>
	    </div>
	    <div id="divAudioInputType" class="subparamsgray displaynone">
	        <span class="firstspan"><label id="laAudioInput" name="laAudioInput"></label></span>
	  	    <span>
		        <select id="selectAudioInputType" class="selectwidth">
		            <option value="MicIn">MicIn</option>
		            <option value="LineIn">LineIn</option>
		        </select>
		    </span>
	    </div>
        <div id="divAudioVolume" class="subparamswhite displaynone">
	        <span class="firstspan left"><label id="laAudioVolume" name="laAudioVolume"></label></span>
	  	    <span class="left" style="padding-left:3px;">
		        <div id="dvAudioVolume" class="slider inputwidth"/>
		    </span>
	    </div>
        <div id="divAudioOutVolume" class="subparamsgray displaynone">
	        <span class="firstspan left"><label name="laAudioOutVolume"></label></span>
	  	    <span class="left" style="padding-left:3px;">
		        <div id="dvAudioOutVolume" class="slider inputwidth"/>
		    </span>
	    </div>
        <div id="divNoiseReduce" class="subparamswhite displaynone">
	        <span class="firstspan"><label name="laNoiseFilter"></label></span>
	  	    <span>
		        <select id="selEnableNoiseFilter" class="selectwidth">
		            <option value="true" name="laToOpen"></option>
		            <option value="false" name="laClose"></option>
		        </select>
		    </span>
	    </div>
    </div>
    <!--ROI-->
    <div class="pane" id="divROI">
        <div>
        	<!--<div class="subparamswhite">
				<span>
                    <input class="checkbox" type="checkbox" id="chEnableROI" onclick="">&nbsp;
                    <label name="laEnable"></label>
                </span>
			</div>
            <div class="mainparams margintop10"><label id="laVideoTabDivBtn" name="laVideoTabDivBtn"></label></div>-->
            <div id="ptzArea" class="margintop10">
            	<div id="main_plugin" class="paramplugin left"/>
                <div id="ptzControl" class="displaynone">
                  <div class="ptzOpe"> <span class="ptzDir">
                    <div><span id="leftup" onMouseDown="SetPTZLeftUpStart()" onMouseUp="SetPTZStop(0)"></span><span id="up" onMouseDown="SetPTZUpStart()" onMouseUp="SetPTZStop(0)"></span><span id="rightup" onMouseDown="SetPTZRightUpStart()" onMouseUp="SetPTZStop(0)"></span></div>
                    <div><span id="left" onMouseDown="SetPTZLeftStart()" onMouseUp="SetPTZStop(0)"></span><span id="auto" onclick="ptzAuto()"></span><span id="right" onMouseDown="SetPTZRightStart()" onMouseUp="SetPTZStop(0)"></span></div>
                    <div><span id="leftdown" onMouseDown="SetPTZLeftDownStart()" onMouseUp="SetPTZStop(0)"></span><span id="down" onMouseDown="SetPTZDownStart()" onMouseUp="SetPTZStop(0)"></span><span id="rightdown" onMouseDown="SetPTZRightDownStart()" onMouseUp="SetPTZStop(0)"></span></div>
                    </span><span class="ptzDis">
                    <div><span class="ptzBtnLeft"></span><span class="ptzBtnMid">
                      <div><span id="zoomIn" onMouseDown="SetZoomInStart()" onMouseUp="SetPTZStop(1)"></span><span class="vLine"></span><span id="zoomOut" onMouseDown="SetZoomOutStart()" onMouseUp="SetPTZStop(1)"></span></div>
                      </span><span class="ptzBtnRight"></span></div>
                    <div><span class="ptzBtnLeft"></span><span class="ptzBtnMid">
                      <div><span id="focusIn" onMouseDown="SetFocusInStart()" onMouseUp="SetFocusStop()"></span><span class="vLine"></span><span id="focusOut" onMouseDown="SetFocusOutStart()" onMouseUp="SetFocusStop()"></span></div>
                      </span><span class="ptzBtnRight"></span></div>
                    <div><span class="ptzBtnLeft"></span><span class="ptzBtnMid">
                      <div><span id="irisIn" onMouseDown="IrisInStart()" onMouseUp="IrisStop()"></span><span class="vLine"></span><span id="irisOut" onMouseDown="IrisOutStart()" onMouseUp="IrisStop()"></span></div>
                      </span><span class="ptzBtnRight"></span></div>
                    </span> </div>
                  <div class="ptzSpeed"><span onclick="ptzReduce()" class="speedReduce"></span><span class="sliderLeft"></span><span id="ptzSlider" class="sliderBar"></span><span class="sliderRight"></span><span onclick="ptzAdd()" class="speedAdd"></span></div>
                  <div class="presetpane">
                    <div id="PresetArea"></div>
                  </div>
                </div>
            </div>
            <div class="subparamswhite margintop10">
                <div class="videocontrols">
                    <input id='CoverStartMapbutton' class="button" name="CoverStartMapbutton" type="button" onclick="StartHuaCover()"/>
                </div>
                <div class="videocontrols">
                    <input id='CoverTimebutton' class="button" name="CleanPreset" type="button" onclick="ClearMapCover('')"/>
                </div>
    		</div>
        </div>
        <div>
        	<div class="mainparams margintop10"><label name="laStreamType"></label></div>
            <div class="subparamswhite">
				<span class="firstspan"><label name="laStreamType"></label></span>
				<span class=""><select id="selStreamType" class="imgselectwidth" onchange="ia(Roi).changeStreamType()"><option value="01" name="StreamTypeInOpt1" disabled></option><option value="02" name="StreamTypeInOpt2" disabled></option></select></span>
			</div>
            <div class="mainparams margintop26"><label name="laFixedROI"></label></div>
            <div class="subparamswhite">
				<span>
                    <input class="checkbox" type="checkbox" id="chEnableFixedROI">&nbsp;
                    <label name="laEnable"></label>
                </span>
			</div>
            <div class="subparamswhite">
				<span class="firstspan"><label name="laROINum"></label></span>
				<span class=""><select id="selFixedROINum" class="imgselectwidth" onchange="ia(Roi).changeFixedROINum()"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></span>
			</div>
            <div class="subparamswhite">
				<span class="firstspan"><label name="laImageQualityLevel"></label></span>
				<span class=""><select id="selFixedImageQuaLevel" class="imgselectwidth" onchange=""></select></span>
			</div>
            <div class="subparamswhite">
				<span class="firstspan"><label name="laROIName"></label></span>
				<span class=""><input type="text" maxlength="32" id="txtRoiName" class="videoinputwidth"/></span>
                <span id="spRoiNameTips"></span>
			</div>
            <div id="divDynamicROI" class="displaynone">
                <div class="mainparams margintop26"><label name="laDynamicROI"></label></div>
                <div class="subparamswhite">
                    <span>
                        <input class="checkbox" type="checkbox" id="chEnableDynTrackROI" onclick="">&nbsp;
                        <label name="laEnable"></label>
                    </span>
                </div>
                <div class="subparamswhite">
                    <span class="firstspan"><label name="laImageQualityLevel"></label></span>
                    <span><select id="selDynImageQuaLevel" class="imgselectwidth" onchange=""></select></span>
                </div>
            </div>
        </div>
    </div>
    <!--<div class="clear"></div>-->
</div>