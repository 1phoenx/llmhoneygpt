<ul class="tabs">
	<li><a id="tree3120" name="tree3120" href="javascript:ia(PlatformAccess).update()"></a></li>
    <li><a id="tree3121" name="tree3121" href="javascript:ia(NMSAccess).update()"></a></li>
    <li><a id="tree3122" name="tree3122" href="javascript:ia(VSB).update()"></a></li>
    <li><a id="tree3123" name="tree3123" href="javascript:ia(PlatReset).update()"></a></li>
</ul>
<div class="panes panewidth" id="divSafety">
    <div id="platformAccessSettings" class="pane">
    	<div class="mainparams"><span id="spAreaTitle"></span></div>
        <div class="displaynone" id="dvServerIpAddr">
            <span class="firstspan"><label name="laServerIpAddr"></label></span>
            <span>
                <input name="ServerIpAddr" id="ServerIpAddr" class="inputwidth" onBlur="" onkeydown="" maxlength="16"/>
            </span>
            <span id="ServerIpAddrTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvServerPort">
            <span class="firstspan"><label name="laServerPort"></label></span>
            <span>
                <input name="ServerPort" id="ServerPort" class="inputwidth" value="" onblur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="ServerPortTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvServerURL">
            <span class="firstspan"><label name="laServerURL"></label></span>
            <span>
                <input name="ServerURL" id="ServerURL" type="text" class="inputwidth" onkeydown="" maxlength="128" onblur="" onkeyup="" />
            </span>
            <span id="ServerURLTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvDomainName">
            <span class="firstspan"><label name="laDomainName"></label></span>
            <span>
                <input id="DomainName" type="text" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laDomainNameDesc"></label>
            </span>
        </div>
        <div class="displaynone" id="dvPUID">
            <span class="firstspan"><label name="laPUID"></label></span>
            <span>
                <input id="PUID" type="text" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laPUIDDesc"></label>
            </span>
        </div>
        <div class="displaynone" id="dvPuCmdPort">
            <span class="firstspan"><label name="laPuCmdPort"></label></span>
            <span>
                <input name="PuCmdPort" id="PuCmdPort" class="inputwidth" value="" onblur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="PuCmdPortTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvRegUserName">
            <span class="firstspan"><label name="laRegUserName"></label></span>
            <span>
                <input id="RegUserName" type="text" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laRegUserNameDesc"></label>
            </span>
        </div>
        <div class="displaynone" id="dvRegPassword">
            <span class="firstspan"><label name="laRegPassword"></label></span>
            <span>
                <input id="RegPassword" type="password" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laRegPasswordDesc"></label>
            </span>
        </div>
        <div class="displaynone" id="dvHeartCycle">
            <span class="firstspan"><label name="laHeartCycle"></label></span>
            <span>
                <input name="HeartCycle" id="HeartCycle" class="inputwidth" value="" onkeydown=""/>
            </span>
            <span id="HeartCycleTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvSelectChannel">
            <span class="firstspan"><label name="laSelectChannel"></label></span>
            <span>
                <select name="SelectChannel" id="SelectChannel" class="selectwidth" onchange="ia(PlatformAccess).changeSelectChannel(this.value)"></select>
            </span>
        </div>
        <div class="displaynone" id="dvChannelID">
            <span class="firstspan"><label name="laChannelID"></label></span>
            <span>
                <input name="ChannelID" id="ChannelID" type="text" class="inputwidth" onkeydown="" maxlength="20" onblur="" onkeyup="" />
            </span>
            <span id="ChannelIDTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvEnableSubStream">
            <span class="firstspan"><label name="laEnableSubStream"></label></span>
            <span>
                <input id="SubStreamEnable" name="SubStreamEnable" type="checkbox" class="checkbox"/>
            </span>
        </div>
        <div class="displaynone" id="dvPreviewMode">
            <span class="firstspan"><label name="laPreviewMode"></label></span>
            <span>
                <select name="PreviewMode" id="PreviewMode" class="selectwidth">
                    <option value="true" id="ModeOpt1" name="ModeOpt1"></option>
                    <option value="false" id="ModeOpt2" name="ModeOpt2"></option>
                </select>
            </span>
        </div>
        <div class="displaynone" id="dvPlaybackMode">
            <span class="firstspan"><label name="laPlaybackMode"></label></span>
            <span>
                <select name="PlaybackMode" id="PlaybackMode" class="selectwidth">
                    <option value="true" id="ModeOpt1" name="ModeOpt1"></option>
                    <option value="false" id="ModeOpt2" name="ModeOpt2"></option>
                </select>
            </span>
        </div>
        <div class="displaynone" id="dvPuNetType">
            <span class="firstspan"><label name="laPuNetType"></label></span>
            <span>
                <select name="PuNetType" id="PuNetType" class="selectwidth"></select>
            </span>
        </div>
        <div class="displaynone" id="dvPreviewLink">
            <span class="firstspan"><label name="laPreviewLink"></label></span>
            <span>
                <input id="PreviewLink" type="text" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laPreviewLinkDesc"></label>
            </span>
        </div>
        <div class="displaynone" id="dvEnableNAT">
            <span class="firstspan"><label name="laEnableNAT"></label></span>
            <span>
                <input id="NATEnable" name="NATEnable" type="checkbox" class="checkbox" onclick="ia(PlatformAccess).EnableNAT()"/>
            </span>
        </div>
        <div class="displaynone" id="dvNatRTSPMap">
            <span class="firstspan"><label name="laNatRTSPMap"></label></span>
            <span>
                <input name="NatRTSPMap" id="NatRTSPMap" class="inputwidth" value="" onBlur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="NatRTSPMapTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvNatRTPMap">
            <span class="firstspan"><label name="laNatRTPMap"></label></span>
            <span>
                <input name="NatRTPMap" id="NatRTPMap" class="inputwidth" value="" onblur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="NatRTPMapTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvNatRTCPMap">
            <span class="firstspan"><label name="laNatRTCPMap"></label></span>
            <span>
                <input name="NatRTCPMap" id="NatRTCPMap" class="inputwidth" value="" onblur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="NatRTCPMapTips" class='formtips'></span>
        </div>
        <div class="displaynone" id="dvEnableSDK">
            <span class="firstspan"><label name="laEnableSDK"></label></span>
            <span>
                <input id="SDKEnable" name="SDKEnable" type="checkbox" class="checkbox"/>
            </span>
        </div>
        <div class="displaynone" id="dvRegStatus">
            <span class="firstspan"><label name="laRegStatus"></label></span>
            <span>
                <select name="RegStatus" id="RegStatus" class="selectwidth" disabled="disabled">
                    <option value="true" id="RegStatusOpt1" name="RegStatusOpt1"></option>
                    <option value="false" id="RegStatusOpt2" name="RegStatusOpt2"></option>
                </select>
            </span>
        </div>
    </div>
    <div id="netManagerAccessSettings" class="pane">
        <div class="subparamswhite displaynone" id="dvNMSEnable">
            <span>
                <input id="NMSEnable" name="NMSEnable" type="checkbox" class="checkbox" onclick="ia(NMSAccess).EnableNMS()"/>
                <label name="laEnableNMS"></label>
            </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laACSURL"></label></span>
            <span>
                <input id="ACSUrl" type="text" class="inputwidth" onkeydown="" maxlength="256" onblur="" onkeyup="" />
            </span>
            <span id="ACSUrlTips" class='formtips'></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laACSUserName"></label></span>
            <span>
                <input id="ACSUserName" type="text" class="inputwidth" onkeydown="" maxlength="64" onblur="" onkeyup="" />
            </span>
            <span id="ACSUserNameTips" class='formtips'></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laACSPassword"></label></span>
            <span>
                <input id="ACSPassword" type="password" class="inputwidth" onkeydown="" maxlength="64" onblur="" onkeyup="" />
            </span>
            <span id="ACSPasswordTips" class='formtips'></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laCPEUserName"></label></span>
            <span>
                <input id="CPEUserName" type="text" class="inputwidth" onkeydown="" maxlength="64" onblur="" onkeyup="" />
            </span>
            <span id="CPEUserNameTips" class='formtips'></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laCPEPassword"></label></span>
            <span>
                <input id="CPEPassword" type="password" class="inputwidth" onkeydown="" maxlength="64" onblur="" onkeyup="" />
            </span>
            <span id="CPEPasswordTips" class='formtips'></span>
        </div>
        <div class="subparamswhite displaynone" id="dvNMSID" style="display:none">
            <span class="firstspan"><label name="laNMSID"></label></span>
            <span>
                <input id="NMSID" type="text" class="inputwidth" onkeydown="" maxlength="64" onblur="" onkeyup="" />
            </span>
            <span id="NMSIDTips" class='formtips'></span>
        </div>
        <div class="subparamsgray displaynone" id="dvNMSHeartCycle">
            <span class="firstspan"><label name="laNMSHeartCycle"></label></span>
            <span>
                <input id="NMSHeartCycle" type="text" class="inputwidth" onkeydown="" onkeyup=""/>&nbsp;&nbsp;<label id="laNMSHeartCycleDesc"></label>
            </span>
        </div>			
    </div>
    <div id="VSBSettings" class="pane">
        <div class="subparamswhite">
            <span>
                <input id="VSBEnable" name="VSBEnable" type="checkbox" class="checkbox" onclick="VSB.prototype.EnableVSB()"/>
                <label name="laEnableVSB"></label>
            </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laVSBIpAddr"></label></span>
            <span>
                <input name="VSBIpAddr" id="VSBIpAddr" class="inputwidth" onblur="" onkeydown="" maxlength="16"/>
            </span>
            <span id="VSBIpAddrTips" class='formtips'></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laVSBPort"></label></span>
            <span>
                <input name="VSBPort" id="VSBPort" class="inputwidth" value="" onblur="" onkeydown=""  maxlength="5"/>
            </span>
            <span id="VSBPortTips" class='formtips'></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laVSBStatus"></label></span>
            <span>
                <select name="VSBStatus" id="VSBStatus" class="selectwidth" disabled="disabled">
                    <option value="true" id="RegStatusOpt1" name="RegStatusOpt1"></option>
                    <option value="false" id="RegStatusOpt2" name="RegStatusOpt2"></option>
                </select>
            </span>
        </div>
    </div>
    <div class="pane" id="divPlatReset">
        <div class="subparamswhite">
            <span>
                <input type="button" name="btnPlatSimpleReset" id="btnPlatSimpleReset" onclick="PlatReset.prototype.toRestoreDefault('basic')" class="button"/>
            </span>
            <span><label name="laPlatSimpleRestore"></label></span>
        </div>
        <div class="subparamsgray">
            <span>
                <input type="button" name="btnPlatReset" id="btnPlatReset" onclick="PlatReset.prototype.toRestoreDefault('full')" class="button"/>
            </span>
            <span><label name="laPlatRestoreDefault"></label></span>
        </div>
    </div>
</div>
