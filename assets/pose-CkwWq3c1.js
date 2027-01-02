import{a as de,d as ur,i as dr,l as el,r as i,u as a}from"./index-jnQnnRqM.js";import{A as o,B as s,D as c,E as l,G as u,H as d,I as f,J as p,K as m,L as h,N as g,O as _,U as v,W as y,X as b,Y as x,_ as S,a as C,b as w,c as ee,d as T,g as E,i as D,j,k as te,l as ne,n as re,o as ie,p as ae,q as oe,s as se,u as ce,v as le,z as ue}from"./three.module-UQnHHtiB.js";var e=class extends ue{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new C;e.deleteAttribute(`uv`);let t=new j({side:1}),n=new j,r=new f(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new _(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new w(e,n,6),o=new g;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new _(e,et(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new _(e,et(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new _(e,et(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new _(e,et(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new _(e,et(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new _(e,et(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function et(e){return new o({color:0,emissive:0xffffff,emissiveIntensity:e})}var tt=class{},nt=new b,rt=new b,it=class extends tt{get type(){return`capsule`}constructor(e){super(),this.offset=e?.offset??new b(0,0,0),this.tail=e?.tail??new b(0,0,0),this.radius=e?.radius??0,this.inside=e?.inside??!1}calculateCollision(e,t,n,r){nt.setFromMatrixPosition(e),rt.subVectors(this.tail,this.offset).applyMatrix4(e),rt.sub(nt);let i=rt.lengthSq();r.copy(t).sub(nt);let a=rt.dot(r);a<=0||(i<=a||rt.multiplyScalar(a/i),r.sub(rt));let o=r.length(),s=this.inside?this.radius-n-o:o-n-this.radius;return s<0&&(r.multiplyScalar(1/o),this.inside&&r.negate()),s}};new b,new l,new b,new b,new b,new b;var at=class extends g{constructor(e){super(),this.colliderMatrix=new c,this.shape=e}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),function(e,t,n){let r=t.elements;e.copy(t),n&&(e.elements[12]=r[0]*n.x+r[4]*n.y+r[8]*n.z+r[12],e.elements[13]=r[1]*n.x+r[5]*n.y+r[9]*n.z+r[13],e.elements[14]=r[2]*n.x+r[6]*n.y+r[10]*n.z+r[14])}(this.colliderMatrix,this.matrixWorld,this.shape.offset)}},ot=new b,st=new b,ct=new WeakMap,lt=new c,ut=new b,k=new b,A=new h,O=new c,dt=new c,en=new b,M=new b,tn=class{constructor(e,t,n={},r=[]){this._currentTail=new b,this._prevTail=new b,this._boneAxis=new b,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new c,this._initialLocalRotation=new h,this._initialLocalChildPosition=new b,this.bone=e,this.bone.matrixAutoUpdate=!1,this.child=t,this.settings={hitRadius:n.hitRadius??0,stiffness:n.stiffness??1,gravityPower:n.gravityPower??0,gravityDir:n.gravityDir?.clone()??new b(0,-1,0),dragForce:n.dragForce??.4},this.limit=null,this.colliderGroups=r}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let e=new Set,t=this.bone.parent;t&&e.add(t);for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++)e.add(this.colliderGroups[t].colliders[n]);return e}get center(){return this._center}set center(e){this._center=e}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:lt}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail)}update(e){var t;if(e<=0)return;this._calcWorldSpaceBoneLength(),O.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),dt.copy(O).invert(),en.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?function(e,t){return e.matrixWorld.decompose(ot,t,st),t}(this.bone.parent,A):A.identity(),A.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(A,this._boneAxis));let n=k.copy(this._boneAxis).transformDirection(O);M.copy(this._currentTail).add(ut.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(n,this.settings.stiffness*e).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*e),M.sub(en).normalize(),(t=this.limit)==null||t.calculateLimit(M),M.multiplyScalar(this._worldSpaceBoneLength).add(en),this._collision(M),this._prevTail.copy(this._currentTail),this._currentTail.copy(M).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,ut.copy(M).applyMatrix4(dt).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(e){var t;for(let n=0;n<this.colliderGroups.length;n++)for(let r=0;r<this.colliderGroups[n].colliders.length;r++){let i=this.colliderGroups[n].colliders[r],a=i.shape.calculateCollision(i.colliderMatrix,e,this.settings.hitRadius,ut);a<0&&(e.addScaledVector(ut,-a),e.sub(en).normalize(),(t=this.limit)==null||t.calculateLimit(e),e.multiplyScalar(this._worldSpaceBoneLength).add(en))}}_calcWorldSpaceBoneLength(){ut.setFromMatrixPosition(this.bone.matrixWorld),this.child?k.setFromMatrixPosition(this.child.matrixWorld):(k.copy(this._initialLocalChildPosition),k.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=ut.sub(k).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:lt}_getMatrixWorldToCenter(){let e=this._center;if(e==null)return lt;let t=ct.get(e);return t==null?(t={matrixWorld:e.matrixWorld.clone(),inverse:e.matrixWorld.clone().invert()},ct.set(e,t)):t.matrixWorld.equals(e.matrixWorld)||(t.matrixWorld.copy(e.matrixWorld),t.inverse.copy(e.matrixWorld).invert()),t.inverse}};function nn(e,t){let n=[],r=e;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(e=>{t(e)})}function rn(e,t){e.children.forEach(e=>{t(e)||rn(e,t)})}var an=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn(`VRMSpringBoneManager: springBones is deprecated. use joints instead.`),this._joints}get colliderGroups(){let e=new Set;return this._joints.forEach(t=>{t.colliderGroups.forEach(t=>{e.add(t)})}),Array.from(e)}get colliders(){let e=new Set;return this.colliderGroups.forEach(t=>{t.colliders.forEach(t=>{e.add(t)})}),Array.from(e)}addJoint(e){this._joints.add(e);let t=this._objectSpringBonesMap.get(e.bone);t??(t=new Set,this._objectSpringBonesMap.set(e.bone,t)),t.add(e),this._isSortedJointsDirty=!0}addSpringBone(e){console.warn(`VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead.`),this.addJoint(e)}deleteJoint(e){this._joints.delete(e),this._objectSpringBonesMap.get(e.bone).delete(e),this._isSortedJointsDirty=!0}deleteSpringBone(e){console.warn(`VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead.`),this.deleteJoint(e)}setInitState(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.setInitState()}}reset(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.reset()}}update(e){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let t=0;t<this._sortedJoints.length;t++){let n=this._sortedJoints[t];n.bone.updateMatrix(),n.bone.updateWorldMatrix(!1,!1),n.update(e),rn(n.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let e=[],t=new Set,n=new Set,r=new Set;for(let i of this._joints)this._insertJointSort(i,t,n,e,r);this._sortedJoints=e;let i=function(e){let t=new Map;for(let n of e){let r=n;do{let n=(t.get(r)??0)+1;if(n===e.size)return r;t.set(r,n),r=r.parent}while(r!==null)}return null}(r);this._ancestors=[],i&&(this._ancestors.push(i),rn(i,e=>(this._objectSpringBonesMap.get(e)?.size??0)>0||(this._ancestors.push(e),!1))),this._isSortedJointsDirty=!1}_insertJointSort(e,t,n,r,i){if(n.has(e))return;if(t.has(e)){this._hasWarnedCircularDependency||=(console.warn(`VRMSpringBoneManager: Circular dependency detected`),!0);return}t.add(e);let a=e.dependencies;for(let e of a){let a=!1,o=null;nn(e,e=>{let s=this._objectSpringBonesMap.get(e);if(s)for(let e of s)a=!0,this._insertJointSort(e,t,n,r,i);else a||(o=e)}),o&&i.add(o)}r.push(e),n.add(e)}_relevantChildrenUpdated(e){return(this._objectSpringBonesMap.get(e)?.size??0)>0||(e.updateWorldMatrix(!1,!1),!1)}},on=Object.defineProperty,sn=Object.getOwnPropertySymbols,cn=Object.prototype.hasOwnProperty,ln=Object.prototype.propertyIsEnumerable,un=(e,t,n)=>t in e?on(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,dn=(e,t)=>{for(var n in t||={})cn.call(t,n)&&un(e,n,t[n]);if(sn)for(var n of sn(t))ln.call(t,n)&&un(e,n,t[n]);return e},er=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,N=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,tr={None:`none`,Normal:`normal`,LitShadeRate:`litShadeRate`,UV:`uv`},nr={None:`none`,WorldCoordinates:`worldCoordinates`,ScreenCoordinates:`screenCoordinates`};function rr(e){return e.colorSpace}var ir=class extends s{constructor(e={}){super({vertexShader:er,fragmentShader:N}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=0,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=tr.None,this._outlineWidthMode=nr.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=p.merge([re.common,re.normalmap,re.emissivemap,re.fog,re.lights,{litFactor:{value:new T(1,1,1)},mapUvTransform:{value:new l},colorAlpha:{value:1},normalMapUvTransform:{value:new l},shadeColorFactor:{value:new T(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new l},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new l},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new T(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new l},parametricRimColorFactor:{value:new T(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new l},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new T(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new l},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new l},outlineWidthFactor:{value:0},outlineColorFactor:{value:new T(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new l},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},e.uniforms??{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([e,t])=>`${e}:${t}`),this.matcapTexture?`matcapTextureColorSpace:${rr(this.matcapTexture)}`:``,this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${rr(this.shadeMultiplyTexture)}`:``,this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${rr(this.rimMultiplyTexture)}`:``].join(`,`),this.onBeforeCompile=e=>{let t=Object.entries(dn(dn({},this._generateDefines()),this.defines)).filter(([e,t])=>!!t).map(([e,t])=>`#define ${e} ${t}`).join(`
`)+`
`;e.vertexShader=t+e.vertexShader,e.fragmentShader=t+e.fragmentShader}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:188,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode===`normal`,DEBUG_LITSHADERATE:this._debugMode===`litShadeRate`,DEBUG_UV:this._debugMode===`uv`,OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===nr.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},ar=e=>new T(e),or={pele:`#E0A8A2`,rosto:`#E6B0A9`,cabelo:`#8E86B8`,tecido:`#8F92D0`,liso:`#9A9CC4`},sr=(e,t,n)=>{let r=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e.customProgramCacheKey=()=>i.call(e)+t};function cr(e,t,n=``,r=ar(`#fff`),i=ar(`#fff`)){let a=ar(e);(t===`pele`||t===`rosto`)&&a.offsetHSL(0,.07,.025);let o=ar(t===`cabelo`?`#5B86D6`:t===`pele`||t===`rosto`?`#8FB4FF`:`#7FA6F5`).multiplyScalar(t===`rosto`?.25:t===`cabelo`?.8:.5),s=new ir({color:a,shadeColorFactor:ar(or[t]),shadingToonyFactor:.94,shadingShiftFactor:t===`rosto`?.16:t===`pele`?.02:-.04,giEqualizationFactor:.9});return s.toneMapped=!1,sr(s,t+n,e=>{Object.assign(e.uniforms,{cA:{value:r},cB:{value:i},cR:{value:o}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vR; varying float vBraco;
      float ehBraco(float i) { return (i > 2.5 && i < 5.5) || (i > 9.5 && i < 12.5) || i > 16.5 ? 1. : 0.; }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vR = position; vBraco = 0.;
      #ifdef USE_SKINNING
        vBraco = dot(skinWeight, vec4(ehBraco(skinIndex.x), ehBraco(skinIndex.y), ehBraco(skinIndex.z), ehBraco(skinIndex.w)));
      #endif`);let a=n?`vec3 W = vec3(.95,.97,1.), tom = cA; vec3 p = vR; float X = abs(p.x); ${n} diffuseColor.rgb = tom;`:``,s=t===`rosto`?`{ float X = abs(vR.x); float r = 1. - smoothstep(.55, 1.05, length(vec2((X - .053) / .02, (vR.y + .037) / .0105))); r = max(r * .33, .55 * smoothstep(.092, .1, X)); r = max(r, .3 * (1. - smoothstep(.5, 1., length(vec2(vR.x / .009, (vR.y + .024) / .007)))) * step(.09, vR.z)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .5, .48), r); vec2 nz = vec2(X, vR.y + .0355 + X * .35); diffuseColor.rgb *= mix(vec3(1.), vec3(.72, .5, .48), on(1. - length(nz / vec2(.0098, .0032))) * step(.085, vR.z)); }`:``,c=t===`cabelo`?`{ float ang = atan(vR.x, vR.z + .03), zig = abs(fract(ang * 3.2) - .5) * 2., zig2 = abs(fract(ang * 9.) - .5) * 2.; float al = normalize(vNormal).y + .16 * zig + .05 * zig2; float w = fwidth(al); float luz = smoothstep(.7 - w, .7 + w, al) * (1. - smoothstep(.83 - w, .83 + w, al)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.7 + vec3(.05, .06, .1), luz * .8); }`:``;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vR; varying float vBraco; uniform vec3 cA; uniform vec3 cB; uniform vec3 cR;
      float on(float v) { float w = fwidth(v) + 1e-5; return smoothstep(-w, w, v); }
      float faixa(float v, float a, float b) { return on(v - a) * on(b - v); }`).replace(`vec4 diffuseColor = vec4( litFactor, opacity );`,`vec4 diffuseColor = vec4( litFactor, opacity );
${a}${s}${c}`).replace(`material.shadeColor = shadeColorFactor;`,`material.shadeColor = shadeColorFactor * diffuseColor.rgb;
        { float borda = 1. - saturate(dot(normal, normalize(vViewPosition))); totalEmissiveRadiance += cR * on(borda - .8 + .1 * normal.y) * smoothstep(-.5, .1, normal.y + .6 * abs(normal.x)); }`)}),s}function lr(e){let t=new ir({outlineWidthMode:`screenCoordinates`,outlineWidthFactor:.0062,outlineColorFactor:e,outlineLightingMixFactor:0,side:1});return t.isOutline=!0,t.toneMapped=!1,sr(t,`traco`,e=>{e.vertexShader=e.vertexShader.replace(`gl_Position.z += 1E-6 * gl_Position.w;`,`vec4 fundo = projectionMatrix * (mvPosition - vec4(0., 0., .016, 0.)); gl_Position.z = fundo.z / fundo.w * gl_Position.w;`)}),t}var t=`varying vec2 p; uniform float feliz, esforco, surpresa, pisca; uniform vec2 olhar; uniform vec3 cPelo, cLinha, cPele;
  vec4 F = vec4(0.);
  float den(float d) { float w = max(fwidth(d), 1e-4); return 1. - smoothstep(-w, w, d); }
  vec3 h(float r, float g, float b) { return pow(vec3(r, g, b) / 255., vec3(2.2)); }
  void por(vec3 c, float a) { a = clamp(a, 0., 1.); F.rgb = mix(F.rgb * F.a, c, a) / max(a + F.a * (1. - a), 1e-4); F.a = a + F.a * (1. - a); }`,n=`if (F.a < .004) discard; gl_FragColor = F;
#include <colorspace_fragment>`,ei=`uniform float lado, alt, baixo, cilio, sobra; ${t}
void main() {
  float t = p.x / 21., q = clamp(abs(t), 0., 1.), cu = pow(1. - pow(q, 2.7), .75), cl = 1. - pow(q, 2.4);
  float cima = alt * (1. + .16 * surpresa - .2 * esforco) * cu + 1.5 * t, emb = -baixo * (1. - .4 * feliz - .22 * esforco) * cl + 1.5 * t, fecha = mix(-baixo * .5 * cl, alt * .42 * cu - 2., feliz) + 1.5 * t;
  cima = mix(cima, fecha, pisca); emb = mix(emb, fecha, pisca);
  float dentro = den(max(p.y - cima, emb - p.y)) * den((abs(t) - 1.) * 21.);
  // branco do olho, com a sombra da pálpebra
  vec3 c = mix(h(250., 252., 255.), h(178., 190., 222.), 1. - smoothstep(2.6, 3.6, cima - p.y));
  vec2 i = p - vec2(olhar.x * lado, olhar.y - .3); float r = length(i / vec2(11., 14.)), v = clamp(i.y / 28. + .5, 0., 1.);
  vec3 iris = mix(h(214., 138., 66.), h(98., 50., 28.), smoothstep(.25, .95, v)); iris = mix(iris, h(236., 178., 96.), .75 * (1. - smoothstep(.35, .5, length((i - vec2(0., -7.)) / vec2(10.6, 8.6)))));
  iris = mix(iris, h(38., 16., 14.), 1. - den((.88 - r) * 11.)); iris = mix(iris, h(20., 9., 12.), den((length(i / vec2(4., 5.7)) - 1.) * 4.)); iris *= mix(1., .74, 1. - smoothstep(2.6, 3.6, cima - p.y));
  c = mix(c, iris, den((r - 1.) * 11.));
  vec2 g = vec2(p.x * lado, p.y) - vec2(olhar.x, olhar.y); c = mix(c, vec3(1.), den((length((g - vec2(4., 6.2)) / vec2(3.3, 4.1)) - 1.) * 2.5)); c = mix(c, vec3(1.), .9 * den((length((g - vec2(-4.2, -6.6)) / vec2(1.7, 2.)) - 1.) * 1.4));
  por(c, dentro);
  // cílios, dobra da pálpebra e linha de baixo
  float d = p.y - cima, gr = (2.4 + cilio * 1.9 * smoothstep(-.5, 1., t)) * smoothstep(1.16, .8, abs(t - .04));
  por(mix(cPele, cLinha, .85), .8 * den(max(emb - p.y - .9, p.y - emb - .1)) * smoothstep(-.7, .3, t) * den((abs(t) - .98) * 21.));
  por(cLinha, den(max(-d - .7, d - gr)) * den((abs(t - .04) - 1.12) * 21.));
  por(cLinha, .45 * (1. - pisca) * den(abs(d - gr - 2.3) - .38) * den((abs(t) - .66) * 21.));
  // sobrancelha
  float u = (p.x - 1.) / 21., yb = 27.5 + 5. * surpresa + 1.6 * feliz - 3. * esforco + 3.4 * (1. - u * u) - 5.5 * esforco * smoothstep(.3, -1., u) + 1.2 * u;
  por(cPelo, den(abs(p.y - yb) - sobra * mix(1., .25, smoothstep(-.5, 1., u)) * smoothstep(-1.02, -.9, u)) * den((abs(u) - 1.) * 21.));
  ${n}
}`,ti=`${t}
void main() {
  float calma = max(0., 1. - feliz - esforco - surpresa), larg = 10.5 * calma + 17. * feliz + 13. * esforco + 6. * surpresa, abre = 14. * feliz + 5.6 * esforco + 11. * surpresa, canto = 2.4 * calma + 5.5 * feliz - 1. * esforco;
  float t = p.x / max(larg, 1.), q = clamp(abs(t), 0., 1.), b = canto * (q * q - .45), w = sqrt(max(0., 1. - q * q)), cima = b + abre * .3 * w * (1. - .55 * feliz), emb = b - abre * .7 * w;
  float dentro = den(max(p.y - cima, emb - p.y)) * den((abs(t) - 1.) * larg) * step(.4, abre);
  vec3 c = h(122., 30., 42.); c = mix(c, h(238., 120., 124.), den((length((p - vec2(0., b - abre * .72)) / vec2(larg * .62, abre * .42 + .01)) - 1.) * 4.));
  c = mix(c, h(255., 253., 250.), max(den(cima - 3.1 - p.y) * step(.5, feliz + esforco), step(.5, esforco)));
  c = mix(c, h(160., 150., 160.), step(.5, esforco) * den(abs(p.y - (cima + emb) * .5) - .3));
  por(c, dentro);
  float traco = min(abs(p.y - cima), abre > .4 ? abs(p.y - emb) : 99.) - mix(.95, .35, q * q);
  por(cLinha, den(traco) * den((abs(t) - 1.) * larg));
  por(cLinha, .28 * calma * den(max(abs(p.y + 6.2 + .02 * p.x * p.x) - .45, abs(p.x) - 3.6)));
  ${n}
}`,ni=`attribute vec2 mm; varying vec2 p; void main() { p = mm; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;function ri(e,t){let n={feliz:{value:0},esforco:{value:0},surpresa:{value:0},pisca:{value:0},olhar:{value:new x},cPelo:{value:ar(t.pelo).lerp(ar(`#120D14`),.25)},cPele:{value:ar(t.pele).multiplyScalar(.5)},cLinha:{value:ar(t.pele).lerp(ar(`#160A10`),.93)}},{alt:r,baixo:i,cilio:a,sobra:o}={masculino:{alt:14.6,baixo:13,cilio:.7,sobra:2.7},neutro:{alt:16,baixo:14,cilio:1.1,sobra:2},feminino:{alt:17.4,baixo:15,cilio:1.8,sobra:1.5}}[t.tipo],c=(t,r,i,a,o,c,l,u,d)=>{let f=[],p=[],m=[];for(let n=0;n<=14;n++)for(let s=0;s<=14;s++){let u=a+(o-a)*s/14,d=c+(l-c)*n/14,h=t+i*u/1e3,g=r+d/1e3;if(f.push(h,g,e(h,g)+.0013),p.push(u,d),s<14&&n<14){let e=n*15+s,t=[e,e+1,e+14+2,e+14+1];m.push(...i>0?[t[0],t[1],t[2],t[0],t[2],t[3]]:[t[0],t[2],t[1],t[0],t[3],t[2]])}}let h=new se;h.setAttribute(`position`,new S(f,3)),h.setAttribute(`mm`,new S(p,2)),h.setIndex(m);let g=new _(h,new s({vertexShader:ni,fragmentShader:u,uniforms:{...n,...d},transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return g.renderOrder=2,g},l=[-1,1].map(e=>c(e*.0375,-.003,e,-25,26,-19,41,ei,{lado:{value:e},alt:{value:r},baixo:{value:i},cilio:{value:a},sobra:{value:o}}));return l.push(c(0,-.0655,1,-21,21,-15,9,ti,{})),{malhas:l,por:e=>{for(let t of[`feliz`,`esforco`,`surpresa`,`pisca`])e[t]!==void 0&&(n[t].value=e[t]);e.x!==void 0&&n.olhar.value.set(e.x,e.y??0)},agora:n}}var{min:ii,max:ai,hypot:oi,abs:si}=Math,P=(e,t,n)=>{let r=ii(1,ai(0,(n-e)/(t-e)));return r*r*(3-2*r)},F=(e,t,n)=>{let r=ai(n-si(e-t),0)/n;return ii(e,t)-r*r*n*.25},I=(e,t,n)=>-F(-e,-t,n),L=(e,t,n,r)=>{let i=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],s=i*i+a*a+o*o;return(t,c,l)=>{let u=ii(1,ai(0,((t-e[0])*i+(c-e[1])*a+(l-e[2])*o)/s));return oi(t-e[0]-i*u,c-e[1]-a*u,l-e[2]-o*u)-n-(r-n)*u}},R=(e,t)=>(n,r,i)=>{let a=(n-e[0])/t[0],o=(r-e[1])/t[1],s=(i-e[2])/t[2],c=oi(a,o,s);return c<1e-6?-ii(...t):c*(c-1)/oi(a/t[0],o/t[1],s/t[2])},z=(e,...t)=>(n,r,i)=>{let a=t[0](n,r,i);for(let o=1;o<t.length;o++)a=F(a,t[o](n,r,i),e);return a};function ci(e,t,n,r){let i=Math.ceil((n[0]-t[0])/r)+1,a=Math.ceil((n[1]-t[1])/r)+1,o=Math.ceil((n[2]-t[2])/r)+1,s=new Float32Array(i*a*o),c=(e,t,n)=>e+i*(t+a*n);for(let n=0;n<o;n+=5)for(let l=0;l<a;l+=5)for(let u=0;u<i;u+=5){let d=e(t[0]+(u+2)*r,t[1]+(l+2)*r,t[2]+(n+2)*r),f=si(d)>r*7;for(let p=n;p<ii(o,n+5);p++)for(let n=l;n<ii(a,l+5);n++)for(let a=u;a<ii(i,u+5);a++)s[c(a,n,p)]=f?d:e(t[0]+a*r,t[1]+n*r,t[2]+p*r)}let l=new Int32Array(s.length).fill(-1),u=[],d=[],f=[],p=.0015,m=(t,n,r)=>{let i=e(t+p,n-p,r-p),a=e(t-p,n-p,r+p),o=e(t-p,n+p,r-p),s=e(t+p,n+p,r+p),c=[i-a-o+s,-i-a+o+s,-i+a-o+s],l=oi(...c)||1;return[c[0]/l,c[1]/l,c[2]/l]};for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++)for(let a=0;a<i-1;a++){let i=0,f=0,p=0,h=0;for(let e=0;e<8;e++)for(let t of[1,2,4])if(!(e&t)){let r=[e&1,e>>1&1,e>>2&1],l=[(e|t)&1,(e|t)>>1&1,(e|t)>>2&1],u=s[c(a+r[0],o+r[1],n+r[2])],d=s[c(a+l[0],o+l[1],n+l[2])];if(u<0!=d<0){let e=u/(u-d);f+=r[0]+(l[0]-r[0])*e,p+=r[1]+(l[1]-r[1])*e,h+=r[2]+(l[2]-r[2])*e,i++}}if(!i)continue;let g=t[0]+(a+f/i)*r,_=t[1]+(o+p/i)*r,v=t[2]+(n+h/i)*r,y=m(g,_,v),b=ai(-r*.5,ii(r*.5,e(g,_,v)));g-=y[0]*b,_-=y[1]*b,v-=y[2]*b,l[c(a,o,n)]=u.length/3,u.push(g,_,v),d.push(...m(g,_,v))}let h=(e,t,n,r,i)=>{ii(e,t,n,r)<0||(i?f.push(e,n,t,e,r,n):f.push(e,t,n,e,n,r))};for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=s[c(n,t,e)]<0;r!==s[c(n+1,t,e)]<0&&h(l[c(n,t-1,e-1)],l[c(n,t,e-1)],l[c(n,t,e)],l[c(n,t-1,e)],!r),r!==s[c(n,t+1,e)]<0&&h(l[c(n-1,t,e-1)],l[c(n-1,t,e)],l[c(n,t,e)],l[c(n,t,e-1)],!r),r!==s[c(n,t,e+1)]<0&&h(l[c(n-1,t-1,e)],l[c(n,t-1,e)],l[c(n,t,e)],l[c(n-1,t,e)],!r)}let g=new se;return g.setAttribute(`position`,new S(u,3)),g.setAttribute(`normal`,new S(d,3)),g.setIndex(f),g}var li=[{n:[-.0015,-.087,.0272],l:[.038,.023,.018],r:[.0094,.0086,.0075],leque:.13},{n:[8e-4,-.092,.0092],l:[.042,.027,.019],r:[.0096,.0088,.0076],leque:.035},{n:[0,-.088,-.0088],l:[.039,.025,.018],r:[.0092,.0084,.0073],leque:-.07},{n:[-.0028,-.079,-.0255],l:[.03,.019,.016],r:[.0081,.0073,.0064],leque:-.2}],B=[[-.006,-.016,.018],[-.013,-.046,.042],[-.017,-.074,.056],[-.02,-.096,.062]],ui=new b(-.6,-.2,-.75),di=[-.03,-.094,0],ea=(e,t)=>[e.n[0],e.n[1]-Math.cos(e.leque)*t,e.n[2]+Math.sin(e.leque)*t],ta=li.map(e=>{let{l:t,r:n}=e,r=[ea(e,-.008),ea(e,t[0]),ea(e,t[0]+t[1]),ea(e,t[0]+t[1]+t[2])];return z(.003,L(r[0],r[1],n[0],n[1]),L(r[1],r[2],n[1]*1.03,n[2]*1.03),L(r[2],r[3],n[2]*1.03,n[2]*.9))}),na=(e,t,n)=>{let r=0,i=1;return ta.forEach((a,o)=>{let s=a(e,t,n);s<i&&(i=s,r=o)}),[r,i]},ra=z(.006,L(B[0],B[1],.0135,.0115),L(B[1],B[2],.0112,.0102),L(B[2],B[3],.0104,.0082)),ia=e=>z(.014,L([0,.04,0],[0,-.008,0],e,e*.94),...li.map(e=>L([0,-.014,e.n[2]*.5],e.n,.0135,.0106)),R([-.009,-.038,.02],[.0135,.03,.0155]),R([-.007,-.046,-.021],[.0115,.031,.0125]));function aa(e){let t=ia(e),n=ci((e,n,r)=>F(F(t(e,n,r),oa(e,n,r),.009),ra(e,n,r),.013),[-.05,-.205,-.066],[.036,.042,.082],.0043),r=n.attributes.position,i=new Uint16Array(r.count*4),a=new Float32Array(r.count*4),[o,s]=[B[0],B[1]],c=s.map((e,t)=>e-o[t]),l=c.reduce((e,t)=>e+t*t,0),u=B.map(e=>new b(...e)),d=[u[1].clone().sub(u[0]),u[2].clone().sub(u[1]),u[3].clone().sub(u[2])].map(e=>e.normalize()),f=new b;for(let e=0;e<r.count;e++){let n=r.getX(e),s=r.getY(e),p=r.getZ(e),[m,h]=na(n,s,p),g=li[m],_=ra(n,s,p),v=t(n,s,p),y=P(-.012,.03,s),b=-(s-g.n[1])*Math.cos(g.leque)+(p-g.n[2])*Math.sin(g.leque),x=P(-.007,.007,Math.min(v,h)-_)*(1-y),S=P(.1,.8,((n-o[0])*c[0]+(s-o[1])*c[1]+(p-o[2])*c[2])/l);f.set(n,s,p);let C=P(-.008,.008,f.clone().sub(u[1]).dot(d[1])),w=P(-.007,.007,f.clone().sub(u[2]).dot(d[2])),ee=1-x-y*(1-x),T=P(-.011,.009,b),E=P(g.l[0]-.008,g.l[0]+.008,b),D=P(g.l[0]+g.l[1]-.007,g.l[0]+g.l[1]+.007,b),j=2+m*3,te=[[0,y*(1-x)],[1,ee*(1-T)+x*(1-S)],[j,ee*T*(1-E)],[j+1,ee*E*(1-D)],[j+2,ee*D],[14,x*S*(1-C)],[15,x*C*(1-w)*S],[16,x*w*C*S]];te.sort((e,t)=>t[1]-e[1]);let ne=te[0][1]+te[1][1]+te[2][1]+te[3][1];for(let t=0;t<4;t++)i[e*4+t]=te[t][0],a[e*4+t]=te[t][1]/ne}return n.setAttribute(`skinIndex`,new ie(i,4)),n.setAttribute(`skinWeight`,new ie(a,4)),n}var oa=(e,t,n)=>na(e,t,n)[1];function sa(){let e=[],t=[],n=[],r=[],i=[],a=new y(1,12,8),o=new c,s=new h,l=new b,u=(c,u,d,f,p)=>{let m=u.clone().negate(),h=d.clone().addScaledVector(m,-d.dot(m)).normalize();s.setFromRotationMatrix(o.makeBasis(h,m,h.clone().cross(m)));let g=e.length/3,_=[f*.3,f*.95,f*.72],v=new b(...c).addScaledVector(h,f*.8);for(let n=0;n<a.attributes.position.count;n++){let o=[a.attributes.position.getX(n),a.attributes.position.getY(n),a.attributes.position.getZ(n)];l.set(o[0]*_[0],o[1]*_[1],o[2]*_[2]).applyQuaternion(s).add(v),e.push(l.x,l.y,l.z),l.set(o[0]/_[0],o[1]/_[1],o[2]/_[2]).normalize().applyQuaternion(s),t.push(l.x,l.y,l.z),r.push(p,0,0,0),i.push(1,0,0,0)}for(let e of a.index.array)n.push(g+e)};li.forEach((e,t)=>u(ea(e,e.l[0]+e.l[1]+e.l[2]*.72),new b(0,-Math.cos(e.leque),Math.sin(e.leque)),new b(1,0,0),e.r[2],4+t*3));let d=new b(...B[2]),f=new b(...B[3]),p=d.clone().lerp(f,.72);u([p.x,p.y,p.z],f.clone().sub(d).normalize(),ui.clone().negate(),.0088,16);let m=new se;return m.setAttribute(`position`,new S(e,3)),m.setAttribute(`normal`,new S(t,3)),m.setAttribute(`skinIndex`,new oe(r,4)),m.setAttribute(`skinWeight`,new S(i,4)),m.setIndex(n),m}var ca=65535,la=(e,t,n,r,i)=>{let a=new Int32Array(n);for(let o=0;o<n;o++){let s=0;for(let r=0;r<i;r++)s|=e[t+r*n+o]<<8*r;a[o]=(s&1?-(s+1>>1):s>>1)+(o>=r?a[o-r]:0)}return a};function ua(e){let t=new DataView(e.buffer,e.byteOffset),n=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0)===1;if(e.length!==36+n*15+r*4+(i?n*12:0))throw Error(`malha incompleta`);let a=36,o=(t,n,r)=>{let i=la(e,a,t,n,r);return a+=t*r,i},s=o(n*3,3,3),c=new Float32Array(n*3);for(let e=0;e<c.length;e++)c[e]=t.getFloat32(12+e%3*4,!0)+s[e]/ca*t.getFloat32(24+e%3*4,!0);let l=o(n*3,3,2),u=new Float32Array(n*3);for(let e=0;e<u.length;e+=3){let t=Math.hypot(l[e],l[e+1],l[e+2])||1;for(let n=0;n<3;n++)u[e+n]=l[e+n]/t}let d=Uint32Array.from(o(r,1,4));if(!i)return{pos:c,nor:u,idx:d};let f=Uint16Array.from(o(n*4,4,1)),p=o(n*4,4,2),m=new Float32Array(n*4);for(let e=0;e<m.length;e+=4){let t=p[e]+p[e+1]+p[e+2]+p[e+3]||1;for(let n=0;n<4;n++)m[e+n]=p[e+n]/t}return{pos:c,nor:u,idx:d,si:f,sw:m}}var da=.42,eo=.275,to=.8879999999999999,no=.525,ro=.52,io=.1,ao=.642,{min:V,max:H,hypot:oo,abs:U,sin:W,cos:so}=Math,co=1.4129999999999998,G=[W(ro),-so(ro)],lo=[W(io),-so(io)],uo=e=>(t,n,r)=>e(U(t),n,r),es={masculino:{sx:.184,hx:.09,cintura:.128,quadril:.146,torax:.164,busto:[.075,1.325,.05,.088,.062,.05],gluteo:.082,braco:1.1,perna:1.04,pescoco:.055,trapezio:.034},feminino:{sx:.156,hx:.097,cintura:.108,quadril:.16,torax:.138,busto:[.066,1.295,.062,.072,.068,.062],gluteo:.092,braco:.9,perna:1.02,pescoco:.044,trapezio:.022},neutro:{sx:.168,hx:.092,cintura:.119,quadril:.15,torax:.152,busto:[.07,1.315,.05,.08,.066,.055],gluteo:.086,braco:1,perna:1,pescoco:.05,trapezio:.027}},ts=z(.035,R([0,-.024,.118],[.044,.03,.058]),R([0,-.012,.05],[.041,.043,.08]),R([0,-.012,-.024],[.038,.05,.043]),L([0,0,-.01],[0,.03,-.013],.041,.042)),ns=(e,t,n)=>H(ts(e,t,n),-.046-t,t-.05-n*.12,-(oo(e,n+.013)-.034+H(0,.02-t)*3)),rs=(e,t,n)=>{let r=V(1,H(0,(n+.026)/.15)),i=oo(e,n+.026-r*.15)-(.042+.007*W(r*Math.PI*.8)),a=U(t+.0475-.012*P(.12,.18,n))-.0125;return oo(H(i+.006,0),H(a+.006,0))+V(0,H(i,a)+.006)-.006},is=R([0,.034,-.014],[.086,.096,.104]),as=e=>{let t=e===`masculino`?1:e===`feminino`?-1:0;return uo(z(.045,is,R([0,-.042,.024],[.063+t*.005,.082,.07]),R([0,-.103,.05],[.03+t*.007,.024+t*.002,.028]),R([.036,-.032+(t<0?.006:0),.056],[.034,.032,.034]),R([.05,-.072,.014],[.026+t*.006,.03,.036]),L([0,-.06,-.012],[0,-.14,-.012],.047+t*.005,.048+t*.005)))},os=z(.012,L([0,-.004,.09],[0,-.0275,.1005],.005,.0078),L([-.006,-.03,.094],[.006,-.03,.094],.006,.006)),ss=(e,t,n)=>{let r=U(e);return-F(-R([.093,-.01,-.014],[.012,.031,.02])(r,t,n),R([.107,-.008,-.008],[.011,.018,.011])(r,t,n),.006)},cs=(e,t,n)=>{let r=.066-.5*U(e),i=P(0,.07,n),a=P(-.012,-.05,n);return(r*i+-.012*(1-i))*(1-a)+-.075*a-t};function ls(e,t,n){let r=(e,n,r)=>-(t(e,n,r)+.004),i=(e,t=0,n=.0012)=>(i,a,o)=>H(I(is(i,a,o)-e-t*P(.03,.12,a)*P(-.08,.05,o)-n*W(i*190+o*25),cs(i,a,o),.012),r(i,a,o)),a=(e,t,n,i)=>(a,o,s)=>H(R(t,e)(a,o,s)-n*(W(a*i+1)*W(o*i)*W(s*i+2)+.6*W(a*i*1.6)*W(o*i*1.5+1)*W(s*i*1.55)),cs(a,o,s)-.014,r(a,o,s)),o=(...e)=>z(.018,...e),s=(e,...t)=>z(.012,...t.slice(1).map((n,r)=>L(t[r],n,e*(1-r/(t.length-1)*.35),r===t.length-2?.0022:e*(1-(r+1)/(t.length-1)*.35)))),c=(e,t)=>{let n=z(e,...t);return(e,t,i)=>H(n(e,t,i),r(e,t,i))},l=c(.004,[-3,-2,-1,0,1,2,3].map(e=>{let t=e*.0205+.004,n=U(e);return s(.0195,[t*.55,.108,.02],[t*1.02,.092-n*.005,.078-n*n*.0035],[t*1.12+.006,.052-n*.004-(e%2?.01:0),.1-n*n*.0052])})),u;if(e===`raspado`)u=i(.0045,0,0);else if(e===`topete`){let e=i(.005,0,0),t=c(.0045,[...[-3,-2,-1,0,1,2,3].map(e=>{let t=e*.0185,n=U(e);return s(.0215,[t,.07-n*.004,.075-n*n*.0032],[t*1.12+.004,.115-n*.005,.088-n*n*.0035],[t*1.25+.014,.142-n*.007-(e%2?.008:0),.045-n*.004])}),...[-2,-1,0,1,2].map(e=>s(.026,[e*.024,.088,.03],[e*.028+.004,.116-U(e)*.006,-.015],[e*.03+.01,.098-U(e)*.008,-.092])),R([0,.07,-.01],[.074,.045,.085])]);u=(n,r,i)=>F(e(n,r,i),H(t(n,r,i),.036-r),.006)}else if(e===`cacheado`)u=a([.122,.116,.126],[0,.058,-.022],.0085,74);else if(e===`black`)u=a([.172,.165,.165],[0,.082,-.036],.0045,62);else if(e===`chanel`||e===`longo`){let t=e===`longo`?-.27:-.115,n=uo(z(.03,R([.06,.02,-.03],[.05,.09,.085]),L([.074,-.02,-.03],[.082,t,-.045],.036,e===`longo`?.022:.034),L([.03,0,-.085],[.04,t-.02,-.09],.05,.034))),a=i(.013,.006);u=(e,t,i)=>H(F(a(e,t,i),H(n(e,t,i),r(e,t,i)+.002,i-.03-.25*H(0,t)),.02)-.0015*W(e*170+i*60),t<.02?i-.035:-1)}else if(e===`rabo`)u=o(i(.011),R([0,.062,-.128],[.026,.026,.028]),L([0,.05,-.145],[0,-.03,-.172],.03,.034),L([0,-.03,-.172],[0,-.13,-.15],.034,.01));else if(e===`coque`)u=o(i(.011),R([0,.15,-.065],[.05,.046,.05]));else if(e===`trancas`){let e=i(.01,0,0),t=[.022,.055,.084].flatMap((e,t)=>{let n=[-.112,-.09,-.04][t];return[L([e,.03,n],[e*1.12,-.24+t*.02,n-.02],.015,.009)]});u=(n,r,i)=>{let a=U(n),o=V(...t.map(e=>e(a,r,i)))-.0028*W(r*210);return o=V(o,L([0,.02,-.12],[0,-.25,-.14],.015,.009)(n,r,i)-.0028*W(r*210)),V(e(n,r,i)-.002*U(W(n*95)),o)}}else{let e=i(.007,.006,0),t=c(.004,[...((e,t)=>[2.1,2.62,3.14,3.66,4.18].map((t,n)=>s(.024,[W(t)*.05,.095,so(t)*.055-.014],[W(t)*.092,.05,so(t)*.1-.02],[W(t)*.1,e-n%2*.012,so(t)*.118-.02])))(-.035,.012),...[-1,1].flatMap(e=>[s(.02,[e*.05,.095,.02],[e*.09,.045,.03],[e*.094,-.012,.034]),s(.022,[e*.05,.095,-.01],[e*.094,.05,-.012],[e*.1,.002,-.02])]),R([0,.062,-.018],[.09,.066,.098])]);u=(n,r,i)=>V(F(e(n,r,i),t(n,r,i),.004),l(n,r,i))}if(e===`chanel`||e===`longo`||e===`coque`){let e=u;u=(t,n,r)=>V(e(t,n,r),l(t,n,r))}return n&&(e===`curto`||e===`topete`)&&(u=i(.008,0,6e-4)),n?(e,t,n)=>H(u(e,t,n),t-.05):u}var us=e=>(t,n,r)=>I(H(is(t,n,r)-.021,-(e(t,n,r)+.002)),U(n-.062+r*.12)-.014,.006),ds=e=>{let t=R([0,.058,.135],[.078,.009,.075]);return(n,r,i)=>V(I(H(is(n,r,i)-.02,-(e(n,r,i)+.002)),.046-r,.006),H(t(n,r+n*n*2.2,i),-(is(n,r,i)-.004)))},ec=e=>{let t=z(.05,R([0,.03,-.018],[.108,.122,.126]),L([0,-.06,-.01],[0,-.17,-.005],.082,.1),R([0,-.205,0],[.14,.05,.105])),n=R([0,-.012,.12],[.062,.082,.09]);return(r,i,a)=>I(H(F(t(r,i,a),V(e(r,i,a)-.013,ss(r,i,a)-.009),.03),-(e(r,i,a)+.004)),-n(r,i,a),.01)},tc=(e,t)=>{let n=R([0,-.0665,.1],[.0265,.0145,.05]);return(r,i,a)=>{let o=U(r),s=H(U(i+.0475+o*.25)-.0065,o-.031,.05-a),c=H((oo(o/.027,(i+.1)/.031)-1)*.027,.02-a),l=H(U(o-.034)-.0068,i+.05,-.1-i,.03-a),u=H(o-.0065+(i+.083)*.2,U(i+.0865)-.006,.03-a),d=H(V(i+.06+(.052-o)*.62,s,l,u),.004-a-(i+.05)*.35),f=e===`bigode`?s:e===`cavanhaque`?V(s,c):I(d,-.128-i,.012);return I(I(t(r,i,a)-(e===`cheia`?.0062:.005),f,.006),-n(r,i,a),.004)}};function nc(e,t){let n=e.attributes.position,r=new Uint16Array(n.count*4),i=new Float32Array(n.count*4);for(let e=0;e<n.count;e++){let a=n.getX(e),o=n.getY(e),s=n.getZ(e),c=U(a),l=a<0?3:10,u=t.fTronco(c,o,s),d=P(-.028,.04,u-t.fBraco(c,o,s)),f=P(-.045,.04,u-t.fPerna(c,o,s))*+(o<1.05),p=o>1.05||c>.26?d:0,m=f*(1-p),h=1-p-m,g=t.tBraco(c,o),_=t.tPerna(c,o),v=P(.9,1.13,o),y=P(1.475,1.56,o),b=P(.24000000000000002,.31000000000000005,g),x=P(.37,.47,_),S=P(2*da-.045,.85,_),C=V(1,H(0,(g-eo-.05)/.2)),w=P(.03,.19,g),ee=P(.05,.26,_),T=[[0,h*(1-v)],[1,h*v*(1-y)],[2,h*v*y],[l,p*(1-b)*(1-w)],[l+1,p*(1-b)*w],[l+2,p*b*(1-C)],[l+3,m*(1-x)*(1-ee)],[l+4,m*(1-x)*ee],[l+5,m*x*(1-S)],[l+6,m*x*S],[l<5?17:18,p*b*C]];T.sort((e,t)=>t[1]-e[1]);let E=T[0][1]+T[1][1]+T[2][1]+T[3][1];for(let t=0;t<4;t++)r[e*4+t]=T[t][0],i[e*4+t]=T[t][1]/E}return e.setAttribute(`skinIndex`,new ie(r,4)),e.setAttribute(`skinWeight`,new ie(i,4)),e}var rc=e=>{let t=e.attributes.position,n=e.attributes.normal,r=new b,i=new b;for(let e=0;e<t.count;e++)r.fromBufferAttribute(t,e).sub(i.set(0,-.01,-.015)).normalize(),i.fromBufferAttribute(n,e).lerp(r,.62).normalize(),n.setXYZ(e,i.x,i.y,i.z)},ic=new Map,ac=(e,t)=>(ic.has(e)||ic.set(e,t()),ic.get(e)),oc=e=>{let t=e.clone();t.scale(-1,1,1);let n=t.index.array;for(let e=0;e<n.length;e+=3){let t=n[e];n[e]=n[e+1],n[e+1]=t}return t},sc=e=>ac(`f`+e.corpo+e.porte,()=>function(e,t){let n=es[e],r=n.sx+[0,0,.012][t],i=n.hx+[0,0,.012][t],a=[-.006,0,.02][t],o=[-.004,0,.011][t],[s,c,l,u,d,f]=n.busto,p=n.braco,m=n.perna,h=(e,t=0,n=0)=>[r+G[0]*e-G[1]*t,co+G[1]*e+G[0]*t,n],g=(e,t=0,n=0)=>[i+lo[0]*e-lo[1]*t,to+lo[1]*e+lo[0]*t,n],_=uo(z(.06,R([0,.945,-.008],[n.quadril+a,.105+a*.4,.104+a]),R([0,1.1,t===2?.014:0],[n.cintura+a*1.5,.16,.086+a*1.7]),R([0,1.28,-.008],[n.torax+a,.17,.106+a]),R([s,c,l],[u+a*.6,d+a*.4,f+a*.6]),R([.072,.905,-.05],[n.gluteo+a*.5,.088,.078+a*.5]),L([0,1.395,-.015],[r-.036,1.4009999999999998,-.008],.06,.044),L([.09,1.42,-.02],[.02,1.5,-.014],n.trapezio,n.trapezio+.008),L([0,1.4,-.012],[0,1.6,.01],n.pescoco+.002+o*.5,n.pescoco-.003+o*.5))),v=z(.03,L(h(.01),h(eo),.044*p+o,.034*p+o),R(h(.045,.003),[.049*p+o,.06,.049*p+o]),L(h(.1,0,.012),h(.19,0,.012),.038*p+o,.034*p+o),L(h(eo),h(.35500000000000004,0,.004),.033*p+o,.035*p+o),L(h(.35500000000000004),h(2*eo),.035*p+o,.0235*p+o*.3)),y=z(.035,L(g(0),g(da),.084*m+o*1.4,.047*m+o),L(g(.1,0,.014),g(.3,0,.012),.074*m+o*1.4,.05*m+o),R(g(da,0,.01),[.042*m+o,.05,.044*m+o]),L(g(da),g(2*da),.043*m+o,.032+o*.4),L(g(.5,.002,-.022),g(.61,0,-.014),.044*m+o,.037*m+o)),b=(e,t,n)=>{let r=U(e);return F(F(_(r,t,n),y(r,t,n),.045),v(r,t,n),.045)},x=(e,t)=>(e-r)*G[0]+(t-co)*G[1],S=(e,t)=>-(e-r)*G[1]+(t-co)*G[0];return{SX:r,HX:i,fTronco:_,fBraco:v,fPerna:y,fCorpo:b,fCima:e=>(t,n,i)=>{let a=U(t),s=.011+.012*P(1.22,.95,n)+(e?0:.006*P(.03,.13,x(a,n))),c=e?H(.078+o-oo(H(0,r+.028-a),(n-co+.02)*.72),V(x(a,n)-.02,S(a,n)+.075*p+o)):-H(.135-x(a,n),-.063*p-o-S(a,n)),l=oo(t,(n-1.512+(e?.02:0))*.85,i-.014)-(e?.108:.086)-o;return I(I(H(b(t,n,i)-s,n-1.53),.92-n,.014),I(c,-l,.007),.012)},fBaixo:e=>e?(e,t,n)=>I(H(b(e,t,n)-.008,t-1),.15-t,.008):(e,t,n)=>I(H(b(e,t,n)-.011-.016*P(.86,.64,t),t-1),.65-t,.014),fMeia:(e,t,n)=>I(b(e,t,n)-.006,t-.165,.009),tBraco:x,qBraco:S,tPerna:(e,t)=>(e-i)*lo[0]+(t-to)*lo[1],kb:p,b:o}}(e.corpo,e.porte)),cc=e=>ac(`r`+e,()=>as(e)),lc=e=>ac(`fc`+e,()=>(e=>(t,n,r)=>{let i=U(t),a=R([.039,.002,.13],[.036,.029,.035])(i,n,r),o=e(t,n,r);return o=-F(-o,a,.03),F(F(o,os(t,n,r),.014),ss(t,n,r),.01)})(cc(e))),uc=(e,t)=>ac(dr(t)[e],()=>function(e,t){let n=sc(t),r=cc(t.corpo),i=t.cabeca===`bone`;switch(e){case`corpo`:return nc(ci(n.fCorpo,[-.56,.02,-.2],[.56,1.62,.2],.0135),n);case`meia`:return nc(ci(n.fMeia,[-.3,.02,-.1],[.3,.19,.09],.0095),n);case`cima`:return nc(ci(n.fCima(t.cima===`regata`),[-.4,.89,-.23],[.4,1.56,.22],.0105),n);case`baixo`:return nc(ci(n.fBaixo(t.baixo===`legging`),[-.34,t.baixo===`legging`?.13:.62,-.23],[.34,1.04,.21],.0105),n);case`mao`:return aa(.0238*n.kb+n.b*.3);case`unha`:return sa();case`tenis`:return ci(ns,[-.07,-.07,-.09],[.07,.08,.2],.006);case`sola`:return ci(rs,[-.07,-.08,-.09],[.07,-.01,.2],.0065);case`cabeca`:{let e=ci(lc(t.corpo),[-.12,-.15,-.14],[.12,.15,.14],.0066);return rc(e),e}case`cabelo`:return ci(ls(t.cabelo,r,i),[-.2,-.32,-.22],[.2,.27,.15],t.cabelo===`trancas`?.0062:.0052);case`acessorio`:return ci({faixa:us,bone:ds,lenco:ec,nada:us}[t.cabeca](r),[-.17,-.28,-.17],[.17,.18,.23],.0075);case`barba`:return ci(tc(t.barba,r),[-.1,-.15,-.03],[.1,.01,.13],.0042)}}(e,t)),dc=e=>{let t=new se,n=(e,n,r)=>t.setAttribute(e,new ie(n,r));return n(`position`,e.pos,3),n(`normal`,e.nor,3),e.si&&e.sw&&(n(`skinIndex`,e.si,4),n(`skinWeight`,e.sw,4)),t.setIndex(new ie(e.pos.length/3>65535?e.idx:Uint16Array.from(e.idx),1)),t};async function r(e){await Promise.all(Object.values(dr(e)).map(async e=>{if(ic.has(e))return;let t=await i(e);if(de(e,!!t),t&&!ic.has(e))try{ic.set(e,dc(ua(t)))}catch{}}))}var tl=e=>e.toFixed(4),nl=(e,t)=>`float t = (X-${tl(e.SX)})*${tl(G[0])} + (p.y-${tl(co)})*(${tl(G[1])}); float q = -(X-${tl(e.SX)})*(${tl(G[1])}) + (p.y-${tl(co)})*${tl(G[0])};
  tom = mix(tom, cB, on(X - .108 - .05*smoothstep(1.0,1.32,p.y)) * on(${t?`1.2`:`1.31`}-p.y) * on(${tl(-.068*e.kb-e.b)}-q)); ${t?``:`tom = mix(tom, W, on(t-.115)*on(vBraco-.62)*on(q+${tl(.058*e.kb+e.b)}));`}
  float d = p.y - 1.2 - p.x*.55; tom = mix(tom, W, max(faixa(d,-.012,.012), faixa(d,-.05,-.032)) * on(p.z-.02) * on(.085+.03*smoothstep(1.1,1.3,p.y)-X));`,rl=`tom = cB; tom = mix(tom, cA, faixa(p.z, -.018, .014) * on(X-.1)); tom = mix(tom, W, max(faixa(p.z, -.026, -.0205), faixa(p.z, .0165, .022)) * on(X-.1));`,il=`float f = p.z - p.y*.7; tom = mix(tom, cB, max(on(p.z-.128), on(-.042-p.z))); tom = mix(tom, W, max(faixa(f,.03,.043), faixa(f,.058,.071)));`,al={rabo:[.9,[0,.05,-.14],[0,-.035,-.17],[0,-.13,-.155]],longo:[.8,[0,-.02,-.06],[0,-.14,-.07],[0,-.27,-.07]],trancas:[.7,[0,0,-.08],[0,-.12,-.1],[0,-.25,-.1]],chanel:[1.4,[0,-.015,-.05],[0,-.12,-.06]],topete:[5,[0,.085,.02],[0,.16,.035]],coque:[5,[0,.11,-.065],[0,.2,-.065]],cacheado:[6,[0,.05,-.02],[0,.18,-.025]],black:[5,[0,.05,-.02],[0,.25,-.035]]};function ol(e){let t=e.corpo+e.porte,n=sc(e),r=lc(e.corpo),i=(e,t=0,n=0,r=0)=>{let i=new D;return i.position.set(t,n,r),e?.add(i),i},o=i(null),s=i(o,0,to),l=i(s),f=i(l,0,ao,-.004),p=[-1,1].map(e=>{let t=i(l,e*n.SX,no),r=i(t),a=i(r,0,-eo),o=i(a,0,-eo);return t.rotation.z=e*ro,{raiz:t,cima:r,baixo:a,giro:i(a,0,-eo*.55),fim:o,s:e,ombroX:e*n.SX,L:eo,repouso:t.quaternion.clone(),sinal:-1}}),g=[-1,1].map(e=>{let t=i(s,e*n.HX),r=i(t),a=i(r,0,-da),o=i(a,0,-da);return t.rotation.z=e*io,{raiz:t,cima:r,baixo:a,giro:null,fim:o,s:e,ombroX:0,L:da,repouso:t.quaternion.clone(),sinal:1}});o.updateMatrixWorld(!0);let y=new d([s,l,f,...[0,1].flatMap(e=>[p[e].raiz,p[e].cima,p[e].baixo,g[e].raiz,g[e].cima,g[e].baixo,g[e].fim]),...p.map(e=>e.giro)]),[,x,S]=ur[e.roupa]??ur[0],C=(a[e.pele]??a[2])[1],w=(el[e.corCabelo]??el[0])[1],E=e=>new T(e),j=cr(C,`pele`),re=cr(C,`rosto`),oe=cr(w,`cabelo`),ue=cr(`#`+E(w).lerp(E(C),.2).getHexString(),`liso`),de=cr(`#FFFFFF`,`tecido`),et=cr(x,`tecido`),tt=cr(`#1C2130`,`liso`),nt=e=>cr(`#FFFFFF`,`tecido`,e,E(x),E(S)),rt=lr(E(C).lerp(E(`#2A0C14`),.82)),ot=lr(E(S).lerp(E(`#05070F`),.6)),st=lr(E(w).lerp(E(`#06050C`),.75)),ct=e=>e===j||e===re?rt:e===oe||e===ue?st:ot,lt=new le;lt.add(o);let ut=[],k=new Set([rt,ot,st,j,re,oe,de,et,tt]),A=(e,t,n=y,r=new c,i=lt,a=!0)=>{k.add(t);for(let o of a?[t,ct(t)]:[t]){let a=new v(e,o);a.castShadow=a.receiveShadow=o===t,a.frustumCulled=!1,a.bind(n,r),i.add(a)}},O=(e,t,n,r=!0)=>{let i=new _(e,t);return i.castShadow=i.receiveShadow=!0,n.add(i),k.add(t),r&&i.add(new _(e,ct(t))),i},dt=e=>(ut.push(e),e),en=[],M=t=>uc(t,e);A(e.cima===`regata`?M(`corpo`):ac(`pele${e.corpo}${e.porte}`,()=>{let e=M(`corpo`),t=e.attributes.position,r=e.index.array,i=n.fCima(!1),a=new Uint8Array(t.count),o=[];for(let e=0;e<t.count;e++)a[e]=+(t.getY(e)>.94&&i(t.getX(e),t.getY(e),t.getZ(e))<-.0085);for(let e=0;e<r.length;e+=3)a[r[e]]&&a[r[e+1]]&&a[r[e+2]]||o.push(r[e],r[e+1],r[e+2]);let s=new se;for(let t in e.attributes)s.setAttribute(t,e.attributes[t]);return s.setIndex(o),s}),j),e.baixo===`bermuda`&&A(M(`meia`),de),A(M(`cima`),nt(nl(n,e.cima===`regata`))),A(M(`baixo`),nt(rl));let nn=M(`mao`),rn=M(`unha`),on=[[ac(`maoE`+t,()=>oc(nn)),ac(`unhaE`,()=>oc(rn))],[nn,rn]],sn=cr(`#`+E(C).lerp(E(`#FFE3DC`),.5).getHexString(),`pele`),cn=p.map((e,t)=>{let n=function(e,t){let n=new b(1,0,0),r=new b(0,0,1),i=(e,n)=>{let r=new D;return r.position.set(t*n[0],n[1],n[2]),e.add(r),r},a=li.map(t=>{let r=i(e,t.n),a=i(r,[0,-t.l[0],0]),o=i(a,[0,-t.l[1],0]);return r.quaternion.setFromAxisAngle(n,-t.leque),[r,a,o]}),o=B.map(e=>new b(...e)),s=[0,1,2].map(e=>{let t=o[e].clone().sub(o[e+1]).normalize(),n=ui.clone().negate();return n.addScaledVector(t,-n.dot(t)).normalize(),new h().setFromRotationMatrix(new c().makeBasis(n,t,n.clone().cross(t)))}),l=s.map((e,n)=>(e=>t>0?e:e.set(e.x,-e.y,-e.z,e.w))(n?s[n-1].clone().invert().multiply(e):e.clone())),u=[];for(let t=0;t<3;t++)u.push(i(t?u[t-1]:e,t?[0,-o[t].distanceTo(o[t-1]),0]:B[0])),u[t].quaternion.copy(l[t]);let d=new h,f=e=>d.setFromAxisAngle(r,-t*e),p=(e,t,r=0)=>{a.forEach(([i,a,o],s)=>{let c=e[s],l=Math.min(1,Math.max(0,c+s*.2*c*(1-c)+(r?.018*Math.sin(r*.9+s*1.3):0))),u=li[s].leque*(1-t*(1-l))*.92;i.quaternion.setFromAxisAngle(n,u-li[s].leque).multiply(f(1.42*l**1.2-.03)),a.quaternion.copy(f(1.72*l**.85)),o.quaternion.copy(f(l**.95))});let i=e[4];[.62*i**1.4-.3*t*(1-i)+.1,.12+.55*i,.08+.85*i].forEach((e,t)=>u[t].quaternion.copy(l[t]).multiply(f(e)))};return{ossos:[...a.flat(),...u],mover:p}}(e.fim,e.s);o.updateMatrixWorld(!0);let r=new d([e.giro,e.fim,...n.ossos]),i=e.fim.matrixWorld.clone();return A(on[t][0],j,r,i),A(on[t][1],sn,r,i,lt,!1),{mover:n.mover,esqueleto:r,agora:[.3,.3,.3,.3,.3],abre:.1}}),ln=(e,t,n=0,r=0)=>cn.forEach((i,a)=>{let[o,s]=a?e:t;i.agora=i.agora.map((e,t)=>n?e+(o-e)*(1-Math.exp(-n*[15,13,11,9,12][t])):o),i.abre=n?i.abre+(s-i.abre)*(1-Math.exp(-n*11)):s,i.mover(i.agora,i.abre,r&&r+a*7)});ln([.3,.1],[.3,.1]);let un=M(`tenis`),dn=M(`sola`),er=nt(il);for(let e of g)O(un,er,e.fim),O(dn,de,e.fim);let N=new le;N.position.set(0,.139,.01),N.scale.setScalar(1.25),f.add(N),O(M(`cabeca`),re,N);let tr=new an;if(e.cabeca!==`lenco`&&e.cabelo!==`careca`){let t=M(`cabelo`),n=e.cabeca===`bone`&&al[e.cabelo]?.[1][1]>0?void 0:al[e.cabelo];if(!n)O(t,oe,N,e.cabeca!==`bone`);else{let[r,...a]=n,s=a[1][1]>a[0][1],c=i(N),u=a.map((e,t)=>{let n=t?a[t-1]:[0,0,0];return{v:[e[0]-n[0],e[1]-n[1],e[2]-n[2]]}}),f=[];u.forEach(({v:e},t)=>f.push(i(t?f[t-1]:N,e[0],e[1],e[2])));let p=ac(`mecha`+e.cabelo+e.corpo+(e.cabeca===`bone`),()=>{let e=t.clone(),n=e.attributes.position,r=new Uint16Array(n.count*4),i=new Float32Array(n.count*4),o=(e,t)=>{let n=a[e][1],r=n+(a[e+1][1]-n)*.55;return s?P(n,r,t):1-P(r,n,t)};for(let e=0;e<n.count;e++){let t=n.getY(e),s=o(0,t),c=a.length>2?o(1,t):0;r.set([0,1,2,0],e*4),i.set([1-s,s*(1-c),s*c,0],e*4)}return e.setAttribute(`skinIndex`,new ie(r,4)),e.setAttribute(`skinWeight`,new ie(i,4)),e});o.updateMatrixWorld(!0);let m=new d([c,f[0],f[+(a.length>2)]]);A(p,oe,m,N.matrixWorld.clone(),N),en.push(m);let h=new at(new it({offset:new b(0,.16,-.012),tail:new b(0,.46,-.02),radius:.105}));l.add(h);for(let e=0;e+1<a.length;e++)tr.addJoint(new tn(f[e],f[e+1],s?{stiffness:r,dragForce:.45}:{stiffness:r,dragForce:.32,gravityPower:.35,hitRadius:.03},s?[]:[{colliders:[h]}]));o.updateMatrixWorld(!0),tr.setInitState()}}if(e.cabelo===`rabo`&&e.cabeca!==`lenco`){let e=O(dt(new u(.024,.009,10,20)),et,N,!1);e.position.set(0,.058,-.133),e.rotation.x=.35}e.cabeca!==`nada`&&O(M(`acessorio`),et,N),e.barba!==`nada`&&O(M(`barba`),ue,N,!1);let nr=(e,t)=>{let n=.15;for(let i=0;i<40;i++){let i=r(e,t,n);if(i<4e-4)break;n-=i*.7}return n},rr=ri(nr,{tipo:e.corpo,pelo:w,pele:C});for(let e of rr.malhas)N.add(e),ut.push(e.geometry),k.add(e.material);if(e.oculos!==`nada`){let t=nr(0,.004)+.008,n=e.oculos===`escuro`?cr(`#161A26`,`liso`):new te({color:`#DFF1FF`,transparent:!0,opacity:.1,depthWrite:!1});for(let r of[-1,1]){let i=new le;i.position.set(r*.038,-.003,t-.006),i.rotation.y=r*.16,N.add(i);let a=e.oculos===`redondo`?40:4,o=new _(dt(new u(.0315,.0024,8,a)),tt),s=new _(dt(new ce(.031,a)),n);if(a===4){for(let e of[o,s])e.rotation.z=Math.PI/4;i.scale.set(1.14,.98,1)}i.add(o,s),k.add(n),k.add(tt),s.renderOrder=3;let c=new _(dt(new m(new ne([[.063,.006,t-.014],[.0885,.006,.042],[.0975,.004,-.008]].map(([e,t,n])=>new b(r*e,t,n))),16,.0024,6)),tt);N.add(c)}let r=new _(dt(new ae(.0024,.0024,.02,8)),tt);r.rotation.z=Math.PI/2,r.position.set(0,.007,t),N.add(r)}if(e.aparelho){let e=cr(`#E9EDF3`,`liso`),t=O(dt(new ee(.0062,.022,6,12)),e,N,!1);t.position.set(.103,.012,-.03),t.rotation.x=.5;let n=O(dt(new u(.014,.0016,6,16,2.6)),et,N,!1);n.position.set(.105,.002,-.012),n.rotation.y=Math.PI/2}return{grupo:lt,corpo:o,quadril:s,tronco:l,cabeca:f,bracos:p,pernas:g,ossos:[o,s,l,f,...[...p,...g].flatMap(e=>[e.raiz,e.cima,e.baixo,...e.giro?[e.giro]:[],e.fim])],dedos:ln,face:rr,molas:tr,descartar:()=>{ut.forEach(e=>e.dispose()),k.forEach(e=>e.dispose()),[y,...en,...cn.map(e=>e.esqueleto)].forEach(e=>e.dispose())}}}var{sin:K,cos:q,PI:sl,max:cl,abs:ll}=Math,ul=.275,dl=sl/2,eu=[.115,.06,0,0,.14],J={q:[0,.893,0],p:eu},tu=[.05,-.525,.04],nu=(e,t,n=.15)=>{let r=e=>[K(t),-q(t)*q(e),K(e)*q(t)],i=r(e),a=r(e+n);return[ul*(i[0]+a[0]),ul*(i[1]+a[1]),ul*(i[2]+a[2])]},ru=(e,t,n,r=.3)=>{let i=[K(t),-q(t)*q(e),q(t)*K(e)],a=[K(t)-K(r),-q(r)*q(e+n),q(r)*K(e+n)],o=Math.hypot(...a);return{m:[ul*(i[0]+a[0]/o),ul*(i[1]+a[1]/o),ul*(i[2]+a[2]/o)],cp:i}},iu=(e,t,n,r,i,a)=>{let o=e=>ru((n-t)/2+e*(n+t)/2,r,i+e*a),s=o(e),c=o(-e);return{m:s.m,cp:s.cp,m2:c.m,cp2:c.cp}},au=e=>e*e*(3-2*e),ou=[1,0,0],Y=[-1,0,0],X=[0,1,0],Z=[0,0,1];function su(e){let t=e=>e&&[e[0],-e[1],-e[2]];return{...e,q:e.q&&[-e.q[0],e.q[1],e.q[2]],b:t(e.b),t:t(e.t),c:t(e.c),p:e.p2??e.p,p2:e.p,m:e.m2??e.m,m2:e.m,d:e.d2??e.d,d2:e.d,cp:e.cp2??e.cp,cp2:e.cp,h:e.h2??e.h,h2:e.h,th:e.th2??e.th,th2:e.th}}var cu=(e,t)=>[e,t,e,su(t)];function lu(e){let t=e=>{let t=e??eu;return[t[0],t[1],t[2],t[3]??0,t[4]??0]},n=e.m??tu,r=e.d??[0,0,0],i=e.th??[0,0,0],a=e.cp??[0,0,0],o=e=>e&&(e[0]||e[1]||e[2])?[.07,.3]:[.33,.1],s=e.h??o(e.d);return{q:e.q??[0,.893,0],b:e.b??[0,0,0],t:e.t??[0,0,0],c:e.c??[0,0,0],p:t(e.p),p2:t(e.p2??e.p),jp:e.jp??[.14,0,1],m:n,m2:e.m2??n,d:r,d2:e.d2??r,th:i,th2:e.th2??i,cp:a,cp2:e.cp2??a,h:s,h2:e.h2??(e.h?s:o(e.d2??e.d))}}function uu(e,t,n){let r={};for(let i in e){let a=e[i],o=t[i];r[i]=a.map((e,t)=>e+(o[t]-e)*n)}return r}var du=[.58,0],ed=[.95,0],td=[.01,1],nd={q:[0,.85,0],p:[.15,.06,.02,0,.2],p2:[.15,.06,-.1,.1,.3],m:[-.05,.02,.27],t:[.08,0,0]},rd={m:[.012,-.385,.02],d:[-.42,-.42,.8],th:[0,1,-.35],cp:[1,-.1,-.6],h:[.24,.35]},id={q:[0,.115,0],b:[-dl,0,0],p:[.13,.06,.42],m:[.27,.05,.02],d:Z,th:Y,c:[.12,0,0]},ad=e=>{let t=Math.asin((e-.13)/1.365),n=e>.5?0:.03;return{q:[0,e-.525*K(t),n-.525*q(t)],b:[dl-t,0,0],c:[-.28,0,0],p:[.09,.13,n-1.362*q(t),1.3],m:[.23,.035,0],d:Z,th:Y,cp:[.8,-.8,-.3]}},od=e=>{let t=Math.asin((e-.07)/.945);return{q:[0,.07+.42*K(t),-.808+.42*q(t)],b:[dl-t,0,0],c:[-.28,0,0],p:[.1,.08,-1.22,2.9],m:[.23,.035,0],d:Z,th:Y,cp:[.8,-.8,-.3]}},sd=(e,t=0)=>{let n=.315+t,r=Math.asin(e?(n-.07)/.945:(n-.13)/1.365);return{q:[0,n-.525*K(r),-.525*q(r)],b:[dl-r,0,0],c:[-.2,0,0],p:e?[.1,.08,-1.33,2.9]:[.09,.13,-1.36*q(r),1.3],m:[.13,.045,.26],d:Z,th:Y,cp:[.1,-.7,.7]}},cd={q:[0,.48,-.517],b:[1.4,0,0],c:[-.35,0,0],p:[.1,.08,-.93,2.9],m:[.17,.035,.02],d:Z,th:Y,cp:[.3,-1,0]},ld={q:[0,.535,0],b:[-dl,0,0],p:[.22,.06,.33,0,.25],c:[.1,0,0],d:X,th:Y,cp:[1,-.5,-.6]},ud={q:[0,.55,-.42],p:[.13,.06,0],b:[.03,0,0]},Q={lado:68,y:.3,h:1.15,w:2.1,el:.24},dd=(e,t,n)=>{let r=e/t*2*sl,i=e=>{let t=K(e),r=cl(0,q(e));return[.085,.06+r*n.y+(t<0?-t*.03:0),t*n.z-r*(n.tras??0),cl(0,-t)*.5*(n.z>0)+r*(n.tras?.9:.15)-cl(0,t)*.22*!!n.z,.05]},a=K(r);return{q:[q(r)*.012,.878+ll(q(r))*n.quique,0],b:[0,a*-.08,0],t:[n.inc??.03,a*.18,0],c:[0,a*-.1,0],p:i(r),p2:i(r+sl),h:du,...iu(-a,n.braco,n.braco*.55,.13,n.cot,n.cot>1?.22:.16)}},ef=(e,t)=>{let n=K(e/1.7*2*sl),r=cl(0,n),i=cl(0,-n),a=t?.5:1;return{q:[-n*.02,.88,0],b:[0,0,n*.03],t:[0,-n*.1*a,-n*.03],c:[0,n*.08,0],p:[.1,.06+r*.34*a,r*.22*a,.1*r,.1],p2:[.1,.06+i*.34*a,i*.22*a,.1*i,.1],...t?{m:[.15,1,.33],d:[0,-.4,1],th:Y}:{h:du,...iu(-n,.5*a,.4*a,.13,1.45,.2)}}},tf={agachar:{cam:{lado:55},amp:.55,f:e=>({q:[0,.893-.393*e,-.24*e],b:[.2*e,0,0],t:[.5*e,0,0],c:[-.45*e,0,0],p:[.15,.06,0,0,.3],jp:[.3,0,1],...ru(.03+2.02*e,.1,.16+.08*e,.06)}),tempos:[1.7,1.3]},sentar:{mundo:!0,cam:{lado:60},props:[`cadeira`],amp:.9,tempos:[.7,1.1,.9,1.1],keys:[{...ud,m:[.13,.64,-.06],d:[0,-.2,1],th:Y},{...ud,q:[0,.57,-.39],b:[.35,0,0],t:[.4,0,0],c:[-.35,0,0],m:[.13,.78,.3],d:[0,0,1],th:Y},{...J,m:[.22,.89,.06]},{...ud,q:[0,.62,-.38],b:[.35,0,0],t:[.38,0,0],c:[-.35,0,0],m:[.13,.85,.3],d:[0,0,1],th:Y}]},taca:{cam:{lado:40},props:[`taca`],punho:!1,amp:.6,keys:[{...J,p:[.16,.06,0,0,.35],jp:[.35,0,1],m:[-.115,-.13,.2],d:[-.2,1,.35],th:[0,.3,-1],cp:[.5,-1,0],h:[.22,.5]},{q:[0,.5,-.2],b:[.1,0,0],t:[.38,0,0],c:[-.3,0,0],p:[.16,.06,0,0,.35],jp:[.35,0,1],m:[-.115,-.13,.2],d:[-.2,1,.35],th:[0,.3,-1],cp:[.5,-1,0],h:[.22,.5]}],tempos:[1.8,1.3]},afundo:{cam:{lado:62,w:1.5},amp:.55,reps:2,tempos:[1.2,1.1,1.2,1.1],keys:cu({...J,m:[-.1,-.38,.1],cp:[1,0,-.4],d:[-.4,-.6,.5]},{q:[0,.53,-.29],t:[.08,0,0],p:[.11,.14,-.7,1,0],p2:[.11,.06,0,0,.05],m:[-.1,-.38,.1],cp:[1,0,-.4],d:[-.4,-.6,.5]})},ponte:{mundo:!0,cam:{...Q,lado:78,z:-.15},props:[`colchonete`],amp:.6,keys:[id,{...id,q:[0,.355,-.045],b:[-dl-.42,0,0],c:[.52,0,0]}],tempos:[1.2,1.5]},terra:{mundo:!0,cam:{lado:68},punho:!0,props:[`halteres`],amp:.6,keys:[{...J,m:[.17,.87,.13],d:[0,-1,0],th:Y},{q:[0,.85,-.2],b:[.62,0,0],t:[.5,0,0],c:[-.45,0,0],p:eu,m:[.17,.55,.2],d:[0,-1,0],th:Y}],tempos:[2,1.4]},panturrilha:{cam:{lado:55},amp:.6,keys:[{...J},{q:[0,.968,.02],p:[.115,.135,.02,.62,.14]}],tempos:[1.1,1.6],facil:{mundo:!0,props:[`cadeiraFrente`],keys:[{...J,m:[.15,1,.33],d:[0,-.4,1],th:Y},{q:[0,.945,.02],p:[.115,.11,.02,.45,.14],m:[.15,1,.33],d:[0,-.4,1],th:Y}]}},perna:{cam:{lado:72,w:1.5},reps:2,tempos:[1.1,1.3,1.1,1.3],keys:cu({...J,...rd},{q:[-.02,.885,.01],t:[.12,0,0],p:[.1,.17,-.42,.55],p2:eu,...rd}),facil:{mundo:!0,props:[`cadeiraFrente`],keys:cu({...J,m:[.15,1,.33],d:[0,-.4,1],th:Y},{q:[-.02,.885,.01],t:[.07,0,0],p:[.1,.12,-.27,.4],p2:eu,m:[.15,1,.33],d:[0,-.4,1],th:Y})}},degrau:{cam:{lado:62,z:.15,y:1,h:2.3},props:[`degrau`],reps:2,tempos:[.6,.5,.5,.7,.5,.5,.6,.6,.5,.5,.7,.5,.5,.6].slice(0,12),keys:(()=>{let e={...J,m:nu(.1,.1,.9)},t={q:[0,.875,.05],t:[.12,0,0],p:[.1,.24,.38],p2:[.1,.06,0,.2],...iu(-1,.35,.4,.12,1.15,.15)},n={...t,q:[.02,.98,.22],p2:[.1,.32,.08,.3]},r=[e,t,n,{q:[0,1.073,.38],p:[.1,.24,.38],m:nu(.1,.1,.9)},n,t];return[...r,...r.map(su)]})()},agachabarra:{cam:{lado:50,w:1.7},props:[`barraCostas`],punho:!0,amp:.6,keys:(()=>{let e={m:[.2,-.06,-.13],d:[0,1,0],th:Y,cp:[.2,-1,-.5],p:[.17,.06,0,0,.35],jp:[.35,0,1]};return[{...e,q:[0,.888,0]},{...e,q:[0,.49,-.26],b:[.25,0,0],t:[.4,0,0],c:[-.4,0,0]}]})(),tempos:[1.9,1.4]},legpress:{mundo:!0,cam:{lado:72,y:.72,z:.1,h:1.6,w:1.9},props:[`legpress`],punho:!0,amp:.7,keys:[{q:[0,.42,-.35],b:[-.62,0,0],c:[.35,0,0],p:[.13,.75,0,-2.356],jp:[.2,.4,1],m:[.33,.37,-.41],d:Z,th:X},{q:[0,.42,-.35],b:[-.62,0,0],c:[.35,0,0],p:[.13,.985,.225,-2.356],jp:[.2,.4,1],m:[.33,.37,-.41],d:Z,th:X}],tempos:[1.3,1.8]},extensora:{mundo:!0,cam:{lado:74,y:.8,z:.12,h:1.7,w:1.7},props:[`extensora`],punho:!0,amp:.6,f:e=>{let t=.05+e*1.4;return{q:[0,.62,-.12],b:[-.12,0,0],p:[.1,.6-.415*q(t),.3+.415*K(t),-t*.95],m:[.3,.555,-.19],d:Z,th:X}},tempos:[1.2,1.8]},parede:{mundo:!0,cam:{lado:80,z:.2},props:[`parede`],amp:.6,keys:(()=>{let e=e=>({q:[0,.06+.835*q(e),-.32+.835*K(e)],b:[e,0,0],c:[-e*.3,0,0],p:[.12,.06+e*.05,-.32,e*.45],m:[.21,1.22,.42],d:X,th:Y,cp:[.7,-1,-.3]});return[e(.17),e(.35)]})(),tempos:[1.6,1.2]},flexaojoelho:{mundo:!0,cam:{...Q,lado:66,z:-.5},props:[`colchonete`],amp:.55,keys:[od(.56),od(.23)],tempos:[1.6,1.1]},flexao:{mundo:!0,cam:{...Q,lado:66,z:-.55},props:[`colchonete`],keys:[ad(.56),ad(.21)],tempos:[1.6,1.1],facil:{keys:[od(.56),od(.25)]}},supino:{mundo:!0,cam:{lado:60,y:.62,z:-.15,h:1.5,w:1.9,el:.3},props:[`banco`,`halteres`],punho:!0,amp:.6,keys:[{...ld,m:[.16,1.055,-.5]},{...ld,m:[.39,.745,-.44]}],tempos:[1.8,1.2]},supinobarra:{mundo:!0,cam:{lado:55,y:.65,z:-.15,h:1.5,w:2,el:.3},props:[`banco`,`barra`],punho:!0,amp:.7,keys:[{...ld,m:[.29,1.03,-.5]},{...ld,m:[.33,.735,-.42]}],tempos:[1.9,1.3]},peitoral:{mundo:!0,cam:{lado:55,y:.85,h:1.8,w:1.6},props:[`peitoral`],punho:!0,amp:.7,keys:[{q:[0,.55,-.1],b:[-.08,0,0],p:[.15,.06,.32,0,.2],m:[.36,1,.13],d:Z,th:X,cp:[1,-.3,-.6]},{q:[0,.55,-.1],b:[-.08,0,0],p:[.15,.06,.32,0,.2],m:[.22,1,.38],d:Z,th:X,cp:[1,-.3,-.6]}],tempos:[1.2,1.7]},ombro:{cam:{lado:25,y:1.02,h:2.3},props:[`halteres`],punho:!0,amp:.6,keys:[{...J,m:[.13,.03,.05],d:X,th:Y,cp:[.8,-1,.1]},{...J,m:[.02,.53,.02],d:X,th:Y,cp:[.8,-1,.1]}],tempos:[1.2,1.7]},lateralhalter:{cam:{lado:18,w:1.8},props:[`halteres`],punho:!0,amp:.7,f:e=>{let t=.12+e*1.42;return{...J,m:[K(t)*.535,-q(t)*.535,.07]}},tempos:[1.3,1.8]},bracos:{cam:{lado:12,w:1.8},amp:.55,f:e=>{let t=.1+e*1.45;return{...J,m:[K(t)*.54,-q(t)*.54,.05]}},tempos:[1.4,1.8]},triceps:{cam:{lado:62,y:1.05,z:.15,h:2.3,w:1.5},props:[`poliaTriceps`],punho:!0,amp:.8,f:e=>{let t=1.95-e*1.8;return{...J,q:[0,.885,-.12],p:[.115,.06,-.12,0,.14],t:[.16,0,0],m:[-.02,-.27-.27*q(t),.09+.27*K(t)],th:Y,cp:[.1,-1,.1]}},tempos:[1.1,1.6]},remadahalter:{mundo:!0,cam:{lado:60},props:[`halteres`],punho:!0,amp:.7,keys:[{q:[0,.83,-.17],b:[.5,0,0],t:[.5,0,0],c:[-.4,0,0],m:[.18,.6,.27],d:[0,-1,0],th:Z},{q:[0,.83,-.17],b:[.5,0,0],t:[.5,0,0],c:[-.4,0,0],m:[.21,.84,.03],d:[0,-1,0],th:Z}],tempos:[1.1,1.7]},rosca:{cam:{lado:38},props:[`halteres`],punho:!0,amp:.8,f:e=>{let t=.12+e*2.2;return{...J,cp:[.12,-1,-.02],m:[.05+.02*e,-.27-.27*q(t),.02+.27*K(t)],th:ou}},tempos:[1.2,1.8]},puxada:{mundo:!0,cam:{lado:118,y:1.05,h:2.3,w:1.6},props:[`poliaAlta`],punho:!0,amp:.7,keys:[{q:[0,.56,0],b:[-.05,0,0],p:[.15,.06,.34],m:[.4,1.53,.09],d:X,th:Y,cp:[.7,-1,-.2]},{q:[0,.56,0],b:[-.16,0,0],c:[-.1,0,0],p:[.15,.06,.34],m:[.38,1.17,.1],d:X,th:Y,cp:[.7,-1,-.2]}],tempos:[1.2,1.8]},remadabaixa:{mundo:!0,cam:{lado:74,y:.75,z:.3,h:1.6,w:2},props:[`poliaBaixa`],punho:!0,amp:.7,keys:[{q:[0,.45,-.12],b:[.05,0,0],t:[.16,0,0],p:[.12,.42,.62,-1.3],m:[.06,.82,.42],th:X,cp:[.25,-.3,-1]},{q:[0,.45,-.12],b:[-.04,0,0],p:[.12,.42,.62,-1.3],m:[.07,.7,.13],th:X,cp:[.25,-.3,-1]}],tempos:[1.1,1.7]},barrafixa:{mundo:!0,cam:{lado:28,y:1.25,h:2.6,w:1.6},props:[`barraFixa`],punho:!0,keys:[{q:[0,1.1,0],p:[.08,.35,-.2,.9],m:[.25,2.17,0],d:X,th:Y,cp:[.9,-1,.1]},{q:[0,1.44,-.05],b:[-.08,0,0],c:[-.15,0,0],p:[.08,.68,-.24,.9],m:[.25,2.17,0],d:X,th:Y,cp:[.9,-1,.1]}],tempos:[1.3,2],amp:.3},nadador:{mundo:!0,cam:{...Q,lado:70,z:.1,w:2.5},props:[`colchonete`],amp:.6,keys:[{q:[0,.115,0],b:[dl,0,0],c:[-.1,0,0],p:[.1,.07,-.83,2.9],m:[.2,.06,1.02],d:Z,th:Y},{q:[0,.115,0],b:[dl,0,0],t:[-.24,0,0],c:[-.15,0,0],p:[.1,.21,-.81,2.9],m:[.2,.33,.98],d:Z,th:Y}],tempos:[1.3,1.6]},prancha:{mundo:!0,cam:{...Q,lado:68,z:-.55,h:1},props:[`colchonete`],keys:[sd(!1),sd(!1,.01)],tempos:[2,2],facil:{keys:[sd(!0),sd(!0,.01)]}},abdominal:{mundo:!0,cam:{...Q,lado:74,z:-.1},props:[`colchonete`],amp:.6,keys:[{...id,m:[.13,.3,-.06],d:[0,.3,1],c:[.15,0,0]},{...id,t:[.52,0,0],c:[.25,0,0],m:[.13,.48,.13],d:[0,.3,1]}],tempos:[1.3,1.6]},inseto:{mundo:!0,cam:{...Q,lado:66,z:-.15,w:2.4},props:[`colchonete`],reps:2,amp:.6,tempos:[1.6,1.4,1.6,1.4],keys:cu({...id,p:[.11,.53,.4,-1.4],m:[.17,.64,-.5],d:X,th:Y,c:[.15,0,0]},{...id,p:[.11,.53,.4,-1.4],p2:[.1,.22,.8,-1.4],m:[.17,.2,-1.03],m2:[.17,.64,-.5],d:[0,.3,-1],d2:X,th:Y,c:[.15,0,0]})},cachorro:{mundo:!0,cam:{...Q,lado:66,y:.42,z:-.4,w:2.4,h:1.2},props:[`colchonete`],reps:2,amp:.6,tempos:[1.4,1.5,1.4,1.5],keys:cu(cd,{...cd,m:[.17,.62,.55],m2:cd.m,p:cd.p,p2:[.09,.5,-1.33,1.6]})},escalador:{mundo:!0,cam:{...Q,lado:66,z:-.55},props:[`colchonete`],reps:2,tempos:[.42,.42],ease:`sine.inOut`,keys:(()=>{let e={...ad(.56)};e.q=[0,.43,-.5],e.p2=e.p;let t={...e,p:[.1,.2,-.72,1.3]};return[t,su(t)]})(),facil:{tempos:[.95,.95]}},marcha:{cam:{lado:35},v:ef,ciclo:1.7,reps:2,facil:{mundo:!0,props:[`cadeiraFrente`]}},corrida:{cam:{lado:42},v:e=>dd(e,.74,{z:.06,y:.2,tras:.24,braco:.7,cot:1.45,quique:.035,inc:.08}),ciclo:.74,reps:2,facil:{v:ef,ciclo:1.7}},esteira:{cam:{lado:58,w:1.7,h:2.5,y:1.02},props:[`esteira`],v:e=>{let t=dd(e,1.15,{z:.27,y:.1,braco:.42,cot:.5,quique:.012});return t.q[1]+=.14,t.p[1]+=.15,t.p2[1]+=.15,t},ciclo:1.15,reps:2},lateral:{cam:{lado:10,w:1.4},reps:2,ciclo:2,v:(e,t)=>{let n=K(e*sl),r=t?.6:1,i=.13+.13*r;return{q:[n*.16*r,.83-ll(n)*.03,0],t:[.06,0,-n*.05],p:[i,.06+cl(0,-n-.4)*.12*r,0,0,.2],p2:[i,.06+cl(0,n-.4)*.12*r,0,0,.2],h:du,...iu(n,.35*r,.5*r,.22,1.5,.15)}}},polichinelo:{cam:{lado:12,y:1.02,h:2.35,w:1.7},ciclo:1.05,v:e=>{let t=(1-q(e/1.05*2*sl))/2,n=ll(K(e/1.05*2*sl)),r=.15+au(t)*2.6;return{q:[0,.87-t*.045+n*.05,0],p:[.1+t*.26,.06+n*.05,0,n*.35,.2],m:[K(r)*.53,-q(r)*.53,.05]}},facil:{ciclo:2.4,reps:2,v:e=>{let t=K(e/2.4*2*sl),n=cl(0,t),r=cl(0,-t),i=.15+(n+r)*1.4;return{q:[0,.875,0],p:[.1+n*.24,.06,0,0,.2],p2:[.1+r*.24,.06,0,0,.2],m:[K(i)*.53,-q(i)*.53,.05]}}}},socos:{cam:{lado:38},punho:!0,reps:2,tempos:[.3,.42,.3,.42],ease:`power2.inOut`,keys:[nd,{...nd,t:[.1,-.35,0],c:[0,.3,0],m:[-.13,.03,.53],th:Y,m2:nd.m,th2:[0,0,0],p2:[.15,.06,-.1,.1,.3]},nd,{...nd,q:[0,.84,.03],t:[.12,.55,0],c:[0,-.45,0],m2:[-.16,.03,.53],th2:Y,m:nd.m,th:[0,0,0],p2:[.15,.08,-.1,.4,.1]}],facil:{tempos:[.55,.7,.55,.7]}},danca:{cam:{lado:6,y:1.02,h:2.3,w:1.8},ease:`power2.out`,tempos:Array(8).fill(.52),reps:1,keys:(()=>{let e={q:[.13,.83,0],b:[0,.15,-.09],t:[0,-.1,.12],c:[0,-.1,-.1],p:[.2,.06,.03,0,.35],p2:[.17,.1,.02,.5,.25],m:[.28,.42,.12],d:[.4,1,0],th:Y,m2:[0,-.39,.03],d2:[-.42,-.42,.8],th2:[0,1,-.35],cp:[1,-.2,-.5],h:td,h2:[.24,.3]},t={q:[.02,.85,0],b:[0,-.2,.04],t:[.12,.35,0],c:[-.08,-.15,0],p:[.1,.06,.02,0,.2],p2:[.12,.3,.14,.4,.1],m:[-.02,-.12,.3],m2:[.1,-.3,-.28],cp:[.7,-.5,-.8],h:ed},n={q:[0,.79,-.04],t:[.16,0,0],c:[-.12,0,0],p:[.21,.06,0,0,.4],m:[-.15,.1,.36],d:[-.2,1,.3],th:[0,.3,-1],cp:[1,-.6,0]},r={q:[0,.9,0],c:[-.15,0,0],p:[.19,.075,0,.15,.3],m:[.2,.47,.05],d:[.3,1,0],th:Y,h:td};return[e,t,su(e),su(t),e,su(e),n,r]})()},respirar:{cam:{lado:14,y:1.02,h:2.35,w:1.7},amp:.35,f:e=>{let t=.12+e*2.75;return{...J,m:[K(t)*.53,-q(t)*.53,.06],c:[-.14*e,0,0],t:[-.05*e,0,0]}},tempos:[4,6]},gato:{mundo:!0,cam:{...Q,lado:80,y:.38,z:-.35,h:1.1},props:[`colchonete`],keys:[{...cd,b:[1.15,0,0],t:[.36,0,0],c:[-.65,0,0],q:[0,.475,-.515]},{...cd,b:[1.72,0,0],t:[-.17,0,0],c:[.6,0,0],q:[0,.5,-.5]}],tempos:[3,3],amp:.7},crianca:{mundo:!0,cam:{...Q,lado:74,z:-.35,h:.95,w:1.9},props:[`colchonete`],keys:[{q:[0,.25,-.8],b:[1.7,0,0],c:[.02,0,0],jp:[.3,1,.25],p:[.11,.08,-.86,2.9],m:[.2,.04,.17],d:Z,th:Y,cp:[.6,-.3,-1]},{q:[0,.243,-.805],b:[1.73,0,0],c:[.02,0,0],jp:[.3,1,.25],p:[.11,.08,-.86,2.9],m:[.2,.04,.19],d:Z,th:Y,cp:[.6,-.3,-1]}],tempos:[4,5]},inclinar:{arco:[1,0,.12],cam:{lado:6,y:1.02,h:2.3},reps:2,amp:.6,tempos:[2.6,2,2.6,2],keys:cu({...J,p:[.17,.06,0,0,.2]},{q:[-.06,.885,0],b:[0,0,.05],t:[0,0,.34],c:[0,0,.12],p:[.17,.06,0,0,.2],m:[-.14,.5,.05],cp:[1,.2,.1],m2:[.02,-.5,.08]})},girar:{cam:{lado:18},reps:2,amp:.6,tempos:[1.8,1.6,1.8,1.6],keys:cu({...J,p:[.17,.06,0,0,.2],m:[-.12,-.06,.24],d:[-1,.15,0],th:X,cp:[1,-.4,0]},{q:[0,.885,0],b:[0,-.18,0],t:[0,-.62,0],c:[0,-.25,0],p:[.17,.06,0,0,.2],m:[-.12,-.06,.24],d:[-1,.15,0],th:X,cp:[1,-.4,0]})},posterior:{mundo:!0,cam:{lado:70},reps:2,amp:.6,tempos:[2,3,2,3],keys:cu({...J,m:[.22,.89,.05]},{q:[0,.82,-.2],b:[.45,0,0],t:[.35,0,0],c:[-.25,0,0],p:[.1,.07,.33,-.5],p2:[.11,.06,-.12],m:[.12,.67,.06],d:[0,-.85,.5],th:Y})},ola:{cam:{lado:14,y:.93,h:1.98,w:.95},tempos:[2.2,.7,.32,.32,.32,.32,.8,2.6],keys:(()=>{let e={q:[.03,.885,0],b:[0,.08,.04],t:[-.03,.06,-.06],c:[0,.05,.02],p:[.13,.06,.03,0,.35],p2:[.12,.06,-.02,0,.25],m:[.012,-.385,.02],d:[-.42,-.42,.8],th:[0,1,-.35],cp:[1,-.1,-.6],h:[.24,.35]},t={...e,q:[-.02,.888,0],b:[0,.05,-.02],t:[-.04,.05,.05],c:[0,.1,-.08],m:[.2,.17,.12],d:[.12,1,0],th:Y,m2:e.m,d2:e.d,th2:e.th,h:[.05,.7],h2:e.h},n={...t,q:[-.024,.887,0],c:[0,.1,-.11],m:[.09,.2,.13],d:[-.35,1,0],h:[.1,.45]};return[e,t,n,t,n,t,{...e},{...e,q:[-.03,.883,0],b:[0,.02,-.04],t:[-.02,-.04,.06],c:[.02,-.12,0]}]})()},vitoria:{cam:{lado:8,y:1.08,h:2.45,w:1.6},ease:`sine.inOut`,tempos:[.34,.3,.3,.5,.34,.3,.3,.7],punho:!0,keys:(()=>{let e={q:[0,.74,-.06],t:[.25,0,0],c:[-.15,0,0],p:[.16,.06,0,0,.3],m:nu(.3,.25,1.4)},t={q:[0,1.1,0],t:[-.1,0,0],c:[-.2,0,0],p:[.24,.27,-.12,.7,.2],m:[.26,.44,.04],d:[.5,1,0],th:Y},n={q:[0,.89,0],c:[-.14,0,0],p:[.19,.06,0,0,.3],m:[.25,.45,.04],d:[.5,1,0],th:Y},r={...n,q:[.05,.88,0],t:[0,0,.06],m:[.2,.47,.04],m2:[.02,.08,.22]};return[e,t,e,n,e,t,{...n,q:[0,.8,-.03]},r]})()},dormir:{mundo:!0,cam:{...Q,lado:60,z:0,w:2.4},props:[`colchonete`],keys:[{...id,p:[.12,.09,.83,-1.1],m:[.3,.05,-.02]},{...id,q:[0,.119,0],p:[.12,.09,.83,-1.1],m:[.3,.05,-.02]}],tempos:[4,6]}};function nf(e,t){let n=tf[e];if(!t)return n;if(n.facil)return{...n,...n.facil};let r=n.amp??1,i=e=>{let t=lu(e[0]);return e.map(e=>uu(t,lu(e),r))};return n.keys?{...n,keys:e===`sentar`?n.keys:i(n.keys)}:n.f?{...n,f:e=>n.f(e*r)}:n}var rf=e=>e.ciclo??(e.tempos??[1.5,1.5]).reduce((e,t)=>e+t,0),af=[`q`,`b`,`t`,`c`,`p`,`p2`,`jp`,`m`,`m2`,`d`,`d2`,`th`,`th2`,`cp`,`cp2`,`h`,`h2`],of=e=>Math.hypot(e[0],e[1],e[2]);function sf(e,t){if(e.punho){let n=[e.props?.84:1,0];t.h=n,t.h2=n}return t}function cf(e,t){let n=rf(e),r=e=>(e%n+n)%n;if(e.v)return n=>sf(e,lu(e.v(n,t)));if(e.f){let[t]=e.tempos??[1.5];return i=>{let a=r(i);return sf(e,lu(e.f(a<t?au(a/t):1-au((a-t)/(n-t)))))}}let i=e.keys.map(t=>sf(e,lu(t))),a=i.length,o=e.tempos??Array(a).fill(1.5),s=i.map(e=>[...af.flatMap(t=>e[t]),of(e.m),of(e.m2)]),c=s[0].length,l=s.map((e,t)=>{let n=(t+a-1)%a,r=(t+1)%a,i=o[n],c=o[t];return e.map((e,t)=>{let a=(e-s[n][t])/i,o=(s[r][t]-e)/c;return a*o<=0?0:3*(i+c)/((2*c+i)/a+(c+2*i)/o)})});return t=>{let n=r(t),u=0;for(;u<a-1&&n>=o[u];)n-=o[u++];let d=Math.min(1,n/o[u]);e.ease===`power2.out`?d+=.45*d*(1-d):e.ease===`power2.inOut`&&(d=au(d));let f=(u+1)%a,p=d*d,m=p*d,h=[];for(let e=0;e<c;e++)h.push((2*m-3*p+1)*s[u][e]+(m-2*p+d)*o[u]*l[u][e]+(3*p-2*m)*s[f][e]+(m-p)*o[u]*l[f][e]);let g={},_=0;for(let e of af){let t=i[0][e].length;g[e]=h.slice(_,_+t),_+=t}if(!e.mundo)for(let[t,n]of[[`m`,h[_]],[`m2`,h[_+1]]]){let r=g[t],[i,a,o]=e.arco??[.4,0,.9],s=Math.max(0,n-of(r)),c=[r[0]+s*i,r[1]+s*a,r[2]+s*o],l=of(c),u=e.arco?1:.8;l>1e-4&&s&&(g[t]=c.map(e=>e*(l+(n-l)*u)/l))}return g}}var lf={t:.035,m:.055,c:.09,d:.11,h:.13};function uf(e,t,n,r=1){let i=e(n),a=Math.min(1,rf(t)/1.4)*r,o=t=>e(Math.max(0,n-t*a));if(i.c=o(lf.c).c,t.mundo)return i;i.t=o(lf.t).t;let s=o(lf.m);i.m=s.m,i.m2=s.m2;let c=o(lf.m*.5);if(i.cp=c.cp,i.cp2=c.cp2,t.props)i.d=s.d,i.d2=s.d2,i.th=s.th,i.th2=s.th2;else{let e=o(lf.d);if(i.d=e.d,i.d2=e.d2,i.th=e.th,i.th2=e.th2,!t.punho)for(let[t,n]of[[`m`,`d`],[`m2`,`d2`]])i[n].some(Boolean)||(i[n]=s[t].map((n,r)=>Math.max(-.3,Math.min(.3,(e[t][r]-n)*1.6))))}let l=o(lf.h);return i.h=l.h,i.h2=l.h2,i}var $=(e,t,n)=>new b(e,t,n);function df(e,t){let n=(e,t=.55,n=0)=>new j({color:e,roughness:t,metalness:n}),r=n(`#E8EEF7`),i=n(`#AEBBD0`,.3,.6),a=n(`#2A3650`,.6),o=n(t,.5),s=n(`#33456B`,.7),c=new le,l=(e,t,n,r=[0,0,0],i=c)=>{let a=new _(e,t);return a.position.set(n[0],n[1],n[2]),a.rotation.set(r[0],r[1],r[2]),a.castShadow=a.receiveShadow=!0,i.add(a),a},u=(e,t,n)=>new C(e,t,n,1,1,1),d=(e,t)=>new ae(e,e,t,20),f=()=>{let e=new le;l(d(.014,.17),i,[0,0,0],[Math.PI/2,0,0],e);for(let t of[-1,1])l(d(.05,.045),a,[0,0,t*.082],[Math.PI/2,0,0],e),l(d(.038,.012),o,[0,0,t*.111],[Math.PI/2,0,0],e);return e},p=(e,t)=>{for(let n of[-1,1])l(d(.17,.035),o,[n*t,0,0],[0,0,Math.PI/2],e),l(d(.13,.03),a,[n*(t+.04),0,0],[0,0,Math.PI/2],e)},m=()=>{let e=l(d(.006,1),r,[0,0,0]);return(t,n)=>{let r=n.clone().sub(t),i=r.length();e.position.copy(t).addScaledVector(r,.5),e.scale.y=i,e.quaternion.setFromUnitVectors($(0,1,0),r.normalize())}},g=(e,t,n)=>{l(u(.09,n,.09),a,[e,n/2,t])},v=(e,t)=>{for(let n=0;n<8;n++)l(u(.24,.05,.13),n<3?o:r,[e,.12+n*.06,t])},y=e=>e.maos[0].clone().add(e.maos[1]).multiplyScalar(.5);switch(e){case`halteres`:{let e=[f(),f()];return c.add(...e),{obj:c,atualizar:t=>e.forEach((e,n)=>{e.position.copy(t.maos[n]),e.quaternion.copy(t.eixos[n])})}}case`taca`:{let e=f();e.scale.setScalar(1.25),c.add(e);let t=new h().setFromEuler(new E(Math.PI/2,0,0));return{obj:c,atualizar:n=>{e.position.copy(y(n)),e.quaternion.copy(n.troncoQ).multiply(t)}}}case`barra`:{let e=new le;l(d(.014,1.7),i,[0,0,0],[0,0,Math.PI/2],e),p(e,.68),c.add(e);for(let e of[-1,1])g(e*.52,-.78,1.02),l(u(.05,.03,.14),i,[e*.52,.98,-.72]);return{obj:c,atualizar:t=>e.position.copy(y(t))}}case`barraCostas`:{let e=new le;return l(d(.014,1.7),i,[0,0,0],[0,0,Math.PI/2],e),p(e,.68),c.add(e),{obj:c,atualizar:t=>{e.position.set(0,no+.035,-.105).applyMatrix4(t.tronco),e.quaternion.copy(t.troncoQ)}}}case`colchonete`:return l(u(.72,.024,2.1),o,[0,.012,0]),{obj:c,atualizar:e=>{c.position.z=(e.tronco.elements[14]+e.pes[0].z)/2*.6+new b(0,no,0).applyMatrix4(e.tronco).z*.4}};case`banco`:l(u(.3,.075,1.25),s,[0,.385,-.42]),l(u(.3,.012,1.25),o,[0,.342,-.42]);for(let e of[-.9,.05])l(u(.05,.33,.05),a,[0,.17,e]),l(u(.42,.04,.05),a,[0,.02,e]);return{obj:c};case`cadeira`:case`cadeiraFrente`:l(u(.42,.045,.4),r,[0,.43,0]),l(u(.42,.24,.03),r,[0,.86,-.185]);for(let e of[-.19,.19]){for(let t of[-.17,.17])l(u(.035,.42,.035),a,[e,.21,t]);l(u(.03,.5,.03),a,[e,.7,-.185])}return c.position.z=e===`cadeira`?-.47:.58,{obj:c};case`parede`:return l(u(1.3,1.95,.05),r,[0,.975,.465]),{obj:c};case`barraFixa`:for(let e of[-1,1])g(e*.62,-.02,2.3),l(u(.09,.05,.8),a,[e*.62,.025,-.02]);return l(d(.017,1.24),o,[0,2.262,0],[0,0,Math.PI/2]),{obj:c};case`degrau`:return l(u(.75,.16,.34),a,[0,.08,.4]),l(u(.77,.02,.36),o,[0,.17,.4]),{obj:c};case`legpress`:{l(u(.4,.09,.36),s,[0,.29,-.25],[.12,0,0]),l(u(.42,.72,.09),s,[0,.58,-.62],[-.62,0,0]),l(u(.5,.2,.7),a,[0,.13,-.4]);let e=new le;l(u(.6,.045,.42),r,[0,-.095,.05],[0,0,0],e),l(u(.52,.09,.09),a,[0,-.16,.05],[0,0,0],e);for(let t of[-1,1])l(d(.17,.05),o,[t*.36,-.17,.05],[0,0,Math.PI/2],e);c.add(e);for(let e of[-1,1])l(u(.05,1.5,.05),i,[e*.27,.75,.42],[-2.356+Math.PI,0,0]),l(d(.015,.14),i,[e*.3,.36,-.32]);return l(u(.7,.05,1.7),a,[0,.025,.1]),{obj:c,atualizar:t=>{e.position.copy(t.pes[0]).add(t.pes[1]).multiplyScalar(.5),e.quaternion.set(1,0,0,0).setFromEuler(new E(-2.356,0,0))}}}case`extensora`:{l(u(.42,.09,.46),s,[0,.49,0]),l(u(.4,.6,.08),s,[0,.88,-.3],[-.12,0,0]),l(u(.12,.44,.3),a,[0,.22,-.05]),l(u(.6,.05,.75),a,[0,.025,-.05]);for(let e of[-1,1])l(d(.015,.16),i,[e*.27,.54,-.1]);let e=l(d(.048,.4),o,[0,0,0],[0,0,Math.PI/2]),t=l(u(.035,.42,.035),i,[.27,0,0]),n=$(.27,.55,.28);return l(d(.05,.08),a,[.27,.55,.28],[0,0,Math.PI/2]),{obj:c,atualizar:r=>{let i=r.pes[0].clone().add(r.pes[1]).multiplyScalar(.5),a=$(0,.6,.3).sub(i).normalize(),o=$(0,-a.z,a.y);i.addScaledVector(a,.05).addScaledVector(o,.085),e.position.copy(i);let s=$(.27,i.y,i.z).clone().sub(n);t.position.copy(n).addScaledVector(s,.5),t.scale.y=s.length()/.42,t.quaternion.setFromUnitVectors($(0,1,0),s.normalize())}}}case`peitoral`:{l(u(.4,.08,.38),s,[0,.42,-.05]),l(u(.34,.8,.08),s,[0,.9,-.29],[-.08,0,0]),l(u(.12,.4,.12),a,[0,.2,-.05]),l(u(.7,.05,.9),a,[0,.025,-.15]),g(0,-.42,1.7),l(u(1,.08,.08),a,[0,1.62,-.42]);let e=[-1,1].map(e=>({s:e,cabo:l(d(.017,.2),o,[0,0,0]),br:l(u(.04,1,.04),i,[0,0,0])}));return{obj:c,atualizar:t=>e.forEach((e,n)=>{let r=t.maos[n];e.cabo.position.copy(r);let i=$(e.s*.48,1.6,-.42),a=r.clone().add($(0,.1,0)).clone().sub(i);e.br.position.copy(i).addScaledVector(a,.5),e.br.scale.y=a.length(),e.br.quaternion.setFromUnitVectors($(0,1,0),a.normalize())})}}case`poliaAlta`:{l(u(.38,.08,.34),s,[0,.42,-.02]),l(u(.1,.4,.1),a,[0,.2,0]),l(d(.06,.42),o,[0,.67,.28],[0,0,Math.PI/2]),l(u(.05,.6,.05),a,[0,.35,.42]),g(0,.62,2.25),v(0,.62),l(u(.07,.07,.62),a,[0,2.22,.35]);let e=l(d(.015,1.05),i,[0,0,0],[0,0,Math.PI/2]),t=m(),n=$(0,2.18,.1);return{obj:c,atualizar:r=>{e.position.copy(y(r)),t(e.position,n)}}}case`poliaTriceps`:{g(0,.68,2.2),v(0,.68),l(u(.07,.07,.4),a,[0,2.16,.5]),l(u(.6,.05,.5),a,[0,.025,.72]);let e=l(d(.015,.46),o,[0,0,0],[0,0,Math.PI/2]),t=m(),n=$(0,2.12,.34);return{obj:c,atualizar:r=>{e.position.copy(y(r)),t(e.position,n)}}}case`poliaBaixa`:{l(u(.34,.08,.75),s,[0,.31,-.18]),l(u(.1,.27,.5),a,[0,.14,-.18]),l(u(.5,.36,.04),r,[0,.42,.73],[.25,0,0]),g(0,1.05,1.7),v(0,1.05),l(u(.1,.06,1.3),a,[0,.03,.45]);let e=l(u(.17,.02,.02),i,[0,0,0]),t=[0,1].map(()=>l(d(.015,.13),o,[0,0,0])),n=m(),f=$(0,.75,.98);return{obj:c,atualizar:r=>{t.forEach((e,t)=>e.position.copy(r.maos[t])),e.position.copy(y(r)).add($(0,0,.05)),n(e.position,f)}}}case`esteira`:l(u(.66,.11,1.5),a,[0,.055,0]),l(u(.5,.012,1.42),n(`#101827`,.9),[0,.115,0]);for(let e of[-1,1])l(u(.05,.02,1.45),o,[e*.295,.12,0]),l(u(.05,1.15,.05),r,[e*.31,.65,.68],[.08,0,0]),l(d(.018,.42),i,[e*.31,.98,.5],[Math.PI/2,0,0]);return l(u(.66,.2,.06),r,[0,1.24,.73],[-.5,0,0]),l(u(.4,.11,.02),o,[0,1.25,.695],[-.5,0,0]),{obj:c}}}var ep=e=>new b(e[0],e[1],e[2]),tp=e=>({maos:[ep([0,0,0]),ep([0,0,0])],eixos:[new h,new h],pes:[ep([0,0,0]),ep([0,0,0])],pesQ:[new h,new h],tronco:e,troncoQ:new h}),np=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},rp=.96;function ip({grupo:e,corpo:t,quadril:n,tronco:r,cabeca:i,bracos:a,pernas:o}){let s=new h,l=new h,u=new b,d=new c,f=ep([0,-1,0]),p=(e,t,n)=>{e.raiz.parent.updateWorldMatrix(!0,!1),e.raiz.parent.getWorldQuaternion(s),u.copy(e.raiz.position).applyMatrix4(e.raiz.parent.matrixWorld);let r=t.clone().sub(u),i=Math.min(Math.max(r.length(),.06),2*e.L-.001);r.normalize();let a=n.clone().addScaledVector(r,-n.dot(r));a.lengthSq()<1e-6&&a.set(0,0,e.sinal).addScaledVector(r,-r.z*e.sinal),a.normalize();let o=Math.acos(i/(2*e.L)),c=r.clone().multiplyScalar(Math.cos(o)).addScaledVector(a,Math.sin(o)),p=a.clone().addScaledVector(c,-a.dot(c)).normalize().multiplyScalar(e.sinal),m=c.clone().negate(),g=m.clone().cross(p);l.setFromRotationMatrix(d.makeBasis(g,m,p));let _=s.clone().invert(),v=_.clone().multiply(l),y=c.clone().applyQuaternion(_),b=new h().setFromUnitVectors(f.clone().applyQuaternion(e.repouso),y);return e.raiz.quaternion.copy(b.multiply(e.repouso)),e.cima.quaternion.copy(e.raiz.quaternion.clone().invert().multiply(v)),e.baixo.rotation.set(e.sinal*2*o,0,0),l.clone().multiply(new h().setFromAxisAngle(ep([1,0,0]),e.sinal*2*o))},m=(e,t)=>{let n=Math.max(0,e.y);return ep([.35*t,0,-1]).applyQuaternion(y.setFromUnitVectors(f,e)).multiplyScalar(1-n*n).add(v.set(1.2*t*n,0,.9*n)).normalize()},g=new b,_=new b,v=new b,y=new h;return{aplicar:(s,c)=>{t.position.set(0,0,0),n.position.set(s.q[0],s.q[1],s.q[2]),n.rotation.set(s.b[0],s.b[1],s.b[2]),r.rotation.set(s.t[0],s.t[1],s.t[2]),i.rotation.set(s.c[0],s.c[1],s.c[2]),e.updateMatrixWorld(!0);let l=n.getWorldQuaternion(new h),u=r.getWorldQuaternion(new h),y=(e,t)=>ep([e[0]*t,e[1],e[2]]);o.forEach((e,t)=>{let n=t?s.p:s.p2,r=e.s,i=p(e,ep([n[0]*r,n[1],n[2]]),y(s.jp,r).applyQuaternion(l));e.fim.quaternion.copy(i.invert().multiply(new h().setFromEuler(new E(n[3],n[4]*r,0,`YXZ`))))}),a.forEach((e,t)=>{let n=e.s,i=t?s.m:s.m2,a=t?s.cp:s.cp2,o=t?s.d:s.d2,l=t?s.th:s.th2,b=c?null:u,x=c?y(i,n):r.localToWorld(y(i,n).add(ep([e.ombroX,no,0])));r.worldToLocal(g.copy(x)).sub(_.set(e.ombroX,no,0));let S=Math.min(1,g.length()/(2*e.L));g.normalize();let C=np((g.y*S+.45)/1.35);e.raiz.position.set(e.ombroX-n*.026*C,no+.052*C,.034*Math.max(-.7,g.z)*S*(1-.5*C));let w=Math.min(1,Math.hypot(...a));_.set(a[0]*n,a[1],a[2]),w>.001&&_.normalize().multiplyScalar(w),_.addScaledVector(m(g,n),1-w);let ee=p(e,x,_.applyQuaternion(u)),T=f.clone().applyQuaternion(ee),E=y(o,n);b&&E.applyQuaternion(b);let D=E.addScaledVector(T,1-Math.min(1,E.length())).normalize(),j=y(l,n);b&&j.applyQuaternion(b);let te=D.angleTo(T);!c&&te>rp&&D.lerpVectors(T,D,rp/te).normalize();let ne=1-Math.min(1,j.length());ne>.001&&j.addScaledVector(v.set(0,0,1).applyQuaternion(ee),ne),j.addScaledVector(D,-j.dot(D)),j.lengthSq()<1e-5&&j.set(0,1,0).addScaledVector(D,-D.y),j.normalize();let re=D.clone().negate();e.fim.quaternion.copy(ee.invert().multiply(new h().setFromRotationMatrix(d.makeBasis(re.clone().cross(j),re,j))));let ie=e.fim.quaternion,ae=2*Math.atan2(ie.y,ie.w);ae>Math.PI?ae-=2*Math.PI:ae<-Math.PI&&(ae+=2*Math.PI),e.giro.rotation.y=ae})},medir:e=>{a.forEach((t,n)=>{e.maos[n].set(t.s*di[0],di[1],di[2]).applyMatrix4(t.fim.matrixWorld),t.fim.getWorldQuaternion(e.eixos[n])}),o.forEach((t,n)=>{t.fim.getWorldPosition(e.pes[n])}),r.getWorldQuaternion(e.troncoQ)}}}export{uf as a,nf as c,ol as d,r as f,cf as i,rf as l,ip as n,lu as o,e as p,df as r,uu as s,tp as t,sf as u};