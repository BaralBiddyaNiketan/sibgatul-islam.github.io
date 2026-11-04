gdjs.name_32manuCode = {};
gdjs.name_32manuCode.localVariables = [];
gdjs.name_32manuCode.idToCallbackMap = new Map();
gdjs.name_32manuCode.GDTitleObjects1= [];
gdjs.name_32manuCode.GDTitleObjects2= [];
gdjs.name_32manuCode.GDPlayObjects1= [];
gdjs.name_32manuCode.GDPlayObjects2= [];
gdjs.name_32manuCode.GDSettingObjects1= [];
gdjs.name_32manuCode.GDSettingObjects2= [];
gdjs.name_32manuCode.GDQuitObjects1= [];
gdjs.name_32manuCode.GDQuitObjects2= [];
gdjs.name_32manuCode.GDMarker_9595WallObjects1= [];
gdjs.name_32manuCode.GDMarker_9595WallObjects2= [];
gdjs.name_32manuCode.GDMarker_9595Wall2Objects1= [];
gdjs.name_32manuCode.GDMarker_9595Wall2Objects2= [];
gdjs.name_32manuCode.GDsoundObjects1= [];
gdjs.name_32manuCode.GDsoundObjects2= [];
gdjs.name_32manuCode.GDmuickObjects1= [];
gdjs.name_32manuCode.GDmuickObjects2= [];
gdjs.name_32manuCode.GDBackObjects1= [];
gdjs.name_32manuCode.GDBackObjects2= [];
gdjs.name_32manuCode.GDSquareWhiteSliderObjects1= [];
gdjs.name_32manuCode.GDSquareWhiteSliderObjects2= [];
gdjs.name_32manuCode.GDsound_9595llllObjects1= [];
gdjs.name_32manuCode.GDsound_9595llllObjects2= [];
gdjs.name_32manuCode.GDBgrund_9595willObjects1= [];
gdjs.name_32manuCode.GDBgrund_9595willObjects2= [];


gdjs.name_32manuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker_Wall"), gdjs.name_32manuCode.GDMarker_9595WallObjects1);
gdjs.copyArray(runtimeScene.getObjects("Marker_Wall2"), gdjs.name_32manuCode.GDMarker_9595Wall2Objects1);
{for(var i = 0, len = gdjs.name_32manuCode.GDMarker_9595WallObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDMarker_9595WallObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.name_32manuCode.GDMarker_9595Wall2Objects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDMarker_9595Wall2Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Setting"), gdjs.name_32manuCode.GDSettingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDSettingObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDSettingObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDSettingObjects1[k] = gdjs.name_32manuCode.GDSettingObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDSettingObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker_Wall2"), gdjs.name_32manuCode.GDMarker_9595Wall2Objects1);
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "Camaramove", (( gdjs.name_32manuCode.GDMarker_9595Wall2Objects1.length === 0 ) ? 0 :gdjs.name_32manuCode.GDMarker_9595Wall2Objects1[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "bounce", 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.name_32manuCode.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDBackObjects1[k] = gdjs.name_32manuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker_Wall"), gdjs.name_32manuCode.GDMarker_9595WallObjects1);
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "Camaramove", (( gdjs.name_32manuCode.GDMarker_9595WallObjects1.length === 0 ) ? 0 :gdjs.name_32manuCode.GDMarker_9595WallObjects1[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "bounce", 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.name_32manuCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDPlayObjects1[k] = gdjs.name_32manuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.name_32manuCode.GDQuitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDQuitObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDQuitObjects1[k] = gdjs.name_32manuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDQuitObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SquareWhiteSlider"), gdjs.name_32manuCode.GDSquareWhiteSliderObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDSquareWhiteSliderObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDSquareWhiteSliderObjects1[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDSquareWhiteSliderObjects1[k] = gdjs.name_32manuCode.GDSquareWhiteSliderObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDSquareWhiteSliderObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.name_32manuCode.GDSquareWhiteSliderObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound").setNumber((( gdjs.name_32manuCode.GDSquareWhiteSliderObjects1.length === 0 ) ? 0 :gdjs.name_32manuCode.GDSquareWhiteSliderObjects1[0].Value(null)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.name_32manuCode.GDBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.name_32manuCode.GDPlayObjects1);
gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.name_32manuCode.GDQuitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Setting"), gdjs.name_32manuCode.GDSettingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDPlayObjects1[k] = gdjs.name_32manuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDPlayObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDSettingObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDSettingObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDSettingObjects1[k] = gdjs.name_32manuCode.GDSettingObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDSettingObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDQuitObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDQuitObjects1[k] = gdjs.name_32manuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDQuitObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.name_32manuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDBackObjects1[k] = gdjs.name_32manuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.name_32manuCode.GDBackObjects1 */
/* Reuse gdjs.name_32manuCode.GDPlayObjects1 */
/* Reuse gdjs.name_32manuCode.GDQuitObjects1 */
/* Reuse gdjs.name_32manuCode.GDSettingObjects1 */
{for(var i = 0, len = gdjs.name_32manuCode.GDPlayObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDPlayObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDSettingObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDSettingObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDQuitObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDQuitObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDBackObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDBackObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.name_32manuCode.GDBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.name_32manuCode.GDPlayObjects1);
gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.name_32manuCode.GDQuitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Setting"), gdjs.name_32manuCode.GDSettingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDPlayObjects1.length;i<l;++i) {
    if ( !(gdjs.name_32manuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDPlayObjects1[k] = gdjs.name_32manuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDPlayObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDSettingObjects1.length;i<l;++i) {
    if ( !(gdjs.name_32manuCode.GDSettingObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDSettingObjects1[k] = gdjs.name_32manuCode.GDSettingObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDSettingObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDQuitObjects1.length;i<l;++i) {
    if ( !(gdjs.name_32manuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDQuitObjects1[k] = gdjs.name_32manuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDQuitObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.name_32manuCode.GDBackObjects1.length;i<l;++i) {
    if ( !(gdjs.name_32manuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.name_32manuCode.GDBackObjects1[k] = gdjs.name_32manuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.name_32manuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.name_32manuCode.GDBackObjects1 */
/* Reuse gdjs.name_32manuCode.GDPlayObjects1 */
/* Reuse gdjs.name_32manuCode.GDQuitObjects1 */
/* Reuse gdjs.name_32manuCode.GDSettingObjects1 */
{for(var i = 0, len = gdjs.name_32manuCode.GDPlayObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDPlayObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDSettingObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDSettingObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDQuitObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDQuitObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.name_32manuCode.GDBackObjects1.length ;i < len;++i) {
    gdjs.name_32manuCode.GDBackObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.name_32manuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.name_32manuCode.GDTitleObjects1.length = 0;
gdjs.name_32manuCode.GDTitleObjects2.length = 0;
gdjs.name_32manuCode.GDPlayObjects1.length = 0;
gdjs.name_32manuCode.GDPlayObjects2.length = 0;
gdjs.name_32manuCode.GDSettingObjects1.length = 0;
gdjs.name_32manuCode.GDSettingObjects2.length = 0;
gdjs.name_32manuCode.GDQuitObjects1.length = 0;
gdjs.name_32manuCode.GDQuitObjects2.length = 0;
gdjs.name_32manuCode.GDMarker_9595WallObjects1.length = 0;
gdjs.name_32manuCode.GDMarker_9595WallObjects2.length = 0;
gdjs.name_32manuCode.GDMarker_9595Wall2Objects1.length = 0;
gdjs.name_32manuCode.GDMarker_9595Wall2Objects2.length = 0;
gdjs.name_32manuCode.GDsoundObjects1.length = 0;
gdjs.name_32manuCode.GDsoundObjects2.length = 0;
gdjs.name_32manuCode.GDmuickObjects1.length = 0;
gdjs.name_32manuCode.GDmuickObjects2.length = 0;
gdjs.name_32manuCode.GDBackObjects1.length = 0;
gdjs.name_32manuCode.GDBackObjects2.length = 0;
gdjs.name_32manuCode.GDSquareWhiteSliderObjects1.length = 0;
gdjs.name_32manuCode.GDSquareWhiteSliderObjects2.length = 0;
gdjs.name_32manuCode.GDsound_9595llllObjects1.length = 0;
gdjs.name_32manuCode.GDsound_9595llllObjects2.length = 0;
gdjs.name_32manuCode.GDBgrund_9595willObjects1.length = 0;
gdjs.name_32manuCode.GDBgrund_9595willObjects2.length = 0;

gdjs.name_32manuCode.eventsList0(runtimeScene);
gdjs.name_32manuCode.GDTitleObjects1.length = 0;
gdjs.name_32manuCode.GDTitleObjects2.length = 0;
gdjs.name_32manuCode.GDPlayObjects1.length = 0;
gdjs.name_32manuCode.GDPlayObjects2.length = 0;
gdjs.name_32manuCode.GDSettingObjects1.length = 0;
gdjs.name_32manuCode.GDSettingObjects2.length = 0;
gdjs.name_32manuCode.GDQuitObjects1.length = 0;
gdjs.name_32manuCode.GDQuitObjects2.length = 0;
gdjs.name_32manuCode.GDMarker_9595WallObjects1.length = 0;
gdjs.name_32manuCode.GDMarker_9595WallObjects2.length = 0;
gdjs.name_32manuCode.GDMarker_9595Wall2Objects1.length = 0;
gdjs.name_32manuCode.GDMarker_9595Wall2Objects2.length = 0;
gdjs.name_32manuCode.GDsoundObjects1.length = 0;
gdjs.name_32manuCode.GDsoundObjects2.length = 0;
gdjs.name_32manuCode.GDmuickObjects1.length = 0;
gdjs.name_32manuCode.GDmuickObjects2.length = 0;
gdjs.name_32manuCode.GDBackObjects1.length = 0;
gdjs.name_32manuCode.GDBackObjects2.length = 0;
gdjs.name_32manuCode.GDSquareWhiteSliderObjects1.length = 0;
gdjs.name_32manuCode.GDSquareWhiteSliderObjects2.length = 0;
gdjs.name_32manuCode.GDsound_9595llllObjects1.length = 0;
gdjs.name_32manuCode.GDsound_9595llllObjects2.length = 0;
gdjs.name_32manuCode.GDBgrund_9595willObjects1.length = 0;
gdjs.name_32manuCode.GDBgrund_9595willObjects2.length = 0;


return;

}

gdjs['name_32manuCode'] = gdjs.name_32manuCode;
