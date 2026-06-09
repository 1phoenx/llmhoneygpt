/*****************************************************
FileName: waveBar
Description: 波动条
Author: tangzhuzhen       
Date: 2013.05.10
 *************************************************/

/*************************************************
Function:		WaveBar
Description:	波动条
Input:			无
Output:			无
return:			无
*************************************************/
function WaveBar() {
    this.m_iJudgeLevel = 1;   //默认1
    this.oContainer =  $('.AudioShowBox');  //容器对象
    this.oJudgeLine = $('.JudgeLine');  //参考线
    this.iContainerWidth = this._GetObjOptValue(this.oContainer, 'width');  //容器宽度
    this.iContainerHeight = this._GetObjOptValue(this.oContainer, 'height');  //容器高度
    this.iContainterLeft = this._GetObjOptValue(this.oContainer, 'left');

    this.arrEntryList = new Array(); //条目数组
	this.iShowEntryNum = 70;  //要显示的条目数

	this.m_iEntryWidth = parseInt(this.iContainerWidth / this.iShowEntryNum, 10);  //内部条目宽度
    this.m_iEntryHeight = this.iContainerHeight; //内部条目高度--跟外部框一样高
    this.m_szEntryName = 'innerWaveDiv';  //内部小div的ID开头名称
    this.m_szFreeID = 0; //重新创建时需要ID
    
	this.UpColor = '#FD9F21';    //高于水平线以上颜色
    this.DownColor = '#232522';  //低于水平线以下颜色
	
}

/*************************************************
Function:		_AddEntry
Description:	添加一个条目
Input:			iValue：数值标识高度
Output:			无
return:			无
*************************************************/
WaveBar.prototype._AddEntry = function(iValue) {
	var iEntryHeight = 1; //默认给1
	if (iValue > 0 && iValue < this.iContainerHeight) {
		iEntryHeight = iValue;
	}
	var oSilder = $(this._CreateDiv(this.m_szEntryName + this.m_szFreeID, 'innerWaveDiv', ''));
	oSilder.css('width', this.m_iEntryWidth + 'px');
	oSilder.css('top', parseInt(this.iContainerHeight - iEntryHeight, 10) + 'px'); //设置top
	oSilder.css('height', iEntryHeight + 'px'); //高度随机

	this.m_szFreeID++;
	if (this.m_szFreeID > (2*this.iShowEntryNum) ) { //超过2倍显示数时，重新计算
		this.m_szFreeID = 0;
	}

	///打印信息
	//var szTips = "当前水平: "+ m_iJudgeLevel + " " + arrEntryList[0].prop('id') + "->left:" + _GetObjOptValue(arrEntryList[0], 'left') + '  Container.left: ' + iContainterLeft;
	//var szTips = "当前水平: "+ this.m_iJudgeLevel + " iValue: " + iValue + " " + oSilder.prop('id') + "->top:" + this._GetObjOptValue(oSilder, 'top') + "  " + oSilder.prop('id') + "->height:" +this._GetObjOptValue(oSilder, 'height');
	//$('#divTips').html(szTips);

	//判断是否超过标准，则需修改颜色
	if (iEntryHeight > this.m_iJudgeLevel) {
		oSilder.css("background-color", this.UpColor);
	} else {
		oSilder.css("background-color", this.DownColor);
	}

	this.arrEntryList.push(oSilder);    //保留下对象
	this._UpdatePos();    //更新位置
	oSilder.appendTo(this.oContainer);    //更新好位置后再显示
}

/*************************************************
Function:		_UpdatePos
Description:	更新所有内部框坐标
Input:			无
Output:			无
return:			无
*************************************************/
WaveBar.prototype._UpdatePos = function() {
	var iLen = this.arrEntryList.length;
	if (iLen <= 0) {
		return;
	}
	for (var i = 0; i < iLen; i++) {
		this.arrEntryList[i].css('left', this.iContainerWidth - (iLen - i)*this.m_iEntryWidth);
	}

	if (this._GetObjOptValue(this.arrEntryList[0], 'left') < (-1 * this.m_iEntryWidth)) {  //这里需要加上自身宽度
		this.arrEntryList[0].remove(); //从容器中移除
		this.arrEntryList.removeByValue(this.arrEntryList[0]);  //这里数组里面将其对象释放掉
	}
}

/*************************************************
Function:		_ChangeLevel
Description:	改变判定级别
Input:			iData
Output:			无
return:			无
*************************************************/
WaveBar.prototype._ChangeLevel = function(iData) {
	if ( !(iData >= 0 && iData <= 100) ) {
		return;
	} else {
        this.m_iJudgeLevel = iData;
    }
    this._MoveLinePos();   //改变参考线位置
    this._UpdateAllEntryColor(); //改变颜色
}

/*************************************************
 Function:		MoveLinePos
 Description:	改变参考线位置
 Input:			    无
 Output:			无
 return:			无
 *************************************************/
WaveBar.prototype._MoveLinePos = function() {
    if (this.m_iJudgeLevel < 1) {  //这里若小于1，参考线会绘制到外边，
        this.oJudgeLine.css('top', (this.iContainerHeight - 1) + 'px');
    } else {
        this.oJudgeLine.css('top', (this.iContainerHeight - this.m_iJudgeLevel) + 'px');
    }
}

/*************************************************
Function:		_UpdateAllEntryColor
Description:	修改所有条目颜色
Input:			无
Output:			无
return:			无
*************************************************/
WaveBar.prototype._UpdateAllEntryColor = function() {
	var iLen = this.arrEntryList.length;
	var iHeightLevel = 0;
	for (var i = 0; i < iLen; i++) {
		iHeightLevel = this._GetObjOptValue(this.arrEntryList[i], 'height');
		if (iHeightLevel > this.m_iJudgeLevel) { //超过水平线
			this.arrEntryList[i].css('background-color', this.UpColor);
		} else {
			this.arrEntryList[i].css('background-color', this.DownColor);
		}
	}
}

/*************************************************
Function:		_CreateDiv
Description:	创建DIV
Input:			iId:编号, szClassName:样式名, szTips:提示信息
Output:			无
return:			无
*************************************************/
WaveBar.prototype._CreateDiv = function(iId, szClassName, szTips) {
	var oDiv = null;
	oDiv = document.createElement('DIV');
	//id
	oDiv.id = iId;
	//内容
	if(szTips != null && szTips != "") {
		oDiv.innerHTML = szTips;
	}
	//样式
	if(szClassName != null && szClassName != "") {
		oDiv.className = szClassName;
	}
	//默认不可选 IE
	oDiv.setAttribute("onselectstart","return false");
	return 	oDiv;
}

/*************************************************
Function:		_GetObjOptValue
Description:	获取对象width, left, height, top数值
Input:			obj, opt
Output:			无
return:			无
*************************************************/
WaveBar.prototype._GetObjOptValue = function(obj, opt) {
	if("" == obj || typeof obj == "undefined" || null == obj) {
		return 0;
	} else if (opt.toLowerCase() == 'width' || opt.toLowerCase() == 'left' || opt.toLowerCase() == 'height' || opt.toLowerCase() == 'top'){
		var iValue = 0;
		try {
			iValue = parseInt(((obj.css(opt)).toLowerCase()).split('px')[0], 10);
		} catch(ex) {
			return 0;	
		}
		return iValue;
	}
	return 0;
}

/*************************************************
 Function:		remove
 Description:	删除数组中的某个元素
 Input:			oValue-值
 Output:		无
 return:		true/false
 *************************************************/
Array.prototype.removeByValue = function(oValue)
{
	var iLen = this.length;
	if(iLen <= 0) {
		return false;
	}
	
	var oRet = null;

	for(var i = 0; i < iLen; i++) {
		if (this[i] === oValue) {
			oRet = this.splice(i,1);
			delete oRet;
			oRet = null;
		}
	}
}