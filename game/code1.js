gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDFloorObjects1= [];
gdjs.Untitled_32sceneCode.GDFloorObjects2= [];
gdjs.Untitled_32sceneCode.GDFloorObjects3= [];
gdjs.Untitled_32sceneCode.GDFloorObjects4= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects1= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects2= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects3= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects4= [];
gdjs.Untitled_32sceneCode.GDGunObjects1= [];
gdjs.Untitled_32sceneCode.GDGunObjects2= [];
gdjs.Untitled_32sceneCode.GDGunObjects3= [];
gdjs.Untitled_32sceneCode.GDGunObjects4= [];
gdjs.Untitled_32sceneCode.GDBulletObjects1= [];
gdjs.Untitled_32sceneCode.GDBulletObjects2= [];
gdjs.Untitled_32sceneCode.GDBulletObjects3= [];
gdjs.Untitled_32sceneCode.GDBulletObjects4= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects1= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects2= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects3= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects4= [];
gdjs.Untitled_32sceneCode.GDcenterObjects1= [];
gdjs.Untitled_32sceneCode.GDcenterObjects2= [];
gdjs.Untitled_32sceneCode.GDcenterObjects3= [];
gdjs.Untitled_32sceneCode.GDcenterObjects4= [];
gdjs.Untitled_32sceneCode.GDSpawnpointObjects1= [];
gdjs.Untitled_32sceneCode.GDSpawnpointObjects2= [];
gdjs.Untitled_32sceneCode.GDSpawnpointObjects3= [];
gdjs.Untitled_32sceneCode.GDSpawnpointObjects4= [];
gdjs.Untitled_32sceneCode.GDWallobjectObjects1= [];
gdjs.Untitled_32sceneCode.GDWallobjectObjects2= [];
gdjs.Untitled_32sceneCode.GDWallobjectObjects3= [];
gdjs.Untitled_32sceneCode.GDWallobjectObjects4= [];
gdjs.Untitled_32sceneCode.GDTimerObjects1= [];
gdjs.Untitled_32sceneCode.GDTimerObjects2= [];
gdjs.Untitled_32sceneCode.GDTimerObjects3= [];
gdjs.Untitled_32sceneCode.GDTimerObjects4= [];


gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Floor"), gdjs.Untitled_32sceneCode.GDFloorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wallobject"), gdjs.Untitled_32sceneCode.GDWallobjectObjects2);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Untitled_32sceneCode.GDFloorObjects2.length !== 0 ? gdjs.Untitled_32sceneCode.GDFloorObjects2[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDWallobjectObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDWallobjectObjects2[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Clocktimer");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Timer"), gdjs.Untitled_32sceneCode.GDTimerObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDTimerObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDTimerObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "Clocktimer"))));
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDWallobjectObjects3Objects = Hashtable.newFrom({"Wallobject": gdjs.Untitled_32sceneCode.GDWallobjectObjects3});
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);
gdjs.copyArray(runtimeScene.getObjects("Wallobject"), gdjs.Untitled_32sceneCode.GDWallobjectObjects3);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].separateFromObjectsList(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDWallobjectObjects3Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects3[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects3[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects3 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getBehavior("Animation").setAnimationName("Run");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length;i<l;++i) {
    if ( !(gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects3[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects3[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects3 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getX() > gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects3[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects3[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects3);
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects3 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].getBehavior("Flippable").flipX(true);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects3[i].getBehavior("Flippable").flipY(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].getX() < gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects2[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects2);
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].getBehavior("Flippable").flipX(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects2[i].getBehavior("Flippable").flipY(false);
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDSpawnpointObjects2Objects = Hashtable.newFrom({"Spawnpoint": gdjs.Untitled_32sceneCode.GDSpawnpointObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Untitled_32sceneCode.GDBulletObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects2});
gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{


gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemySpawn");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Spawnpoint"), gdjs.Untitled_32sceneCode.GDSpawnpointObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "EnemySpawn") > 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDSpawnpointObjects2Objects);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDSpawnpointObjects2 */
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects, (( gdjs.Untitled_32sceneCode.GDSpawnpointObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDSpawnpointObjects2[0].getPointX("")), (( gdjs.Untitled_32sceneCode.GDSpawnpointObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDSpawnpointObjects2[0].getPointY("")), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemySpawn");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( !(gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Animation").getAnimationName() == "_Hurt") ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("center"), gdjs.Untitled_32sceneCode.GDcenterObjects2);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDcenterObjects2.length !== 0 ? gdjs.Untitled_32sceneCode.GDcenterObjects2[0] : null), 10, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("center"), gdjs.Untitled_32sceneCode.GDcenterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getX() >= (( gdjs.Untitled_32sceneCode.GDcenterObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcenterObjects2[0].getPointX("")) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("center"), gdjs.Untitled_32sceneCode.GDcenterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getX() >= (( gdjs.Untitled_32sceneCode.GDcenterObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcenterObjects2[0].getPointX("")) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Untitled_32sceneCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDBulletObjects2 */
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Health").Hit(1, true, true, null);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Animation").setAnimationName("_Hurt");
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].setAnimationFrame(0);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "2fc4f0b35cb71e79a78ee9a82d3cec533c3771442377c6e1905dd6a03493fadb_Jump_Land_01.wav", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Animation").getAnimationName() == "_Hurt" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Animation").setAnimationName("Walking");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects1[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Untitled_32sceneCode.GDBulletObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Untitled_32sceneCode.GDBulletObjects2});
gdjs.Untitled_32sceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects2[i].setPosition((( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getPointX("GunPoint")),(( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getPointY("GunPoint")));
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects2[i].rotateTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 0, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects2);
gdjs.Untitled_32sceneCode.GDBulletObjects2.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects2[i].getBehavior("FireBullet").Fire((gdjs.Untitled_32sceneCode.GDGunObjects2[i].getPointX("Bulletpoint")), (gdjs.Untitled_32sceneCode.GDGunObjects2[i].getPointY("Bullerpoint")), gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects, (gdjs.Untitled_32sceneCode.GDGunObjects2[i].getAngle()), 150, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDGunObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDGunObjects2[i].getBehavior("FireBullet").HasJustFired(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDGunObjects2[k] = gdjs.Untitled_32sceneCode.GDGunObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDGunObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Gun2", false, 50, /* Error during generation, function not found: flotreng */ 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Untitled_32sceneCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDBulletObjects2Objects, 500, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDBulletObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getBehavior("Health").IsDead(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects1[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcenterObjects1Objects = Hashtable.newFrom({"center": gdjs.Untitled_32sceneCode.GDcenterObjects1});
gdjs.Untitled_32sceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("center"), gdjs.Untitled_32sceneCode.GDcenterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcenterObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


};gdjs.Untitled_32sceneCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Timer"), gdjs.Untitled_32sceneCode.GDTimerObjects2);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDTimerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDTimerObjects2[i].setZOrder((( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getZOrder()) + 10);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Untitled_32sceneCode.GDBulletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].setZOrder((gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].getPointY("")));
}
for(var i = 0, len = gdjs.Untitled_32sceneCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDBulletObjects2[i].setZOrder((gdjs.Untitled_32sceneCode.GDBulletObjects2[i].getPointY("")));
}
for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].setZOrder((gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getPointY("")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Gun"), gdjs.Untitled_32sceneCode.GDGunObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDGunObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDGunObjects1[i].setZOrder((( gdjs.Untitled_32sceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects1[0].getZOrder()) + 1);
}
}
}

}


};gdjs.Untitled_32sceneCode.eventsList6 = function(runtimeScene) {

{


gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList3(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList4(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList5(runtimeScene);
}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDFloorObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects4.length = 0;

gdjs.Untitled_32sceneCode.eventsList6(runtimeScene);
gdjs.Untitled_32sceneCode.GDFloorObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDFloorObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDGunObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDBulletObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcenterObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDSpawnpointObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDWallobjectObjects4.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDTimerObjects4.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
