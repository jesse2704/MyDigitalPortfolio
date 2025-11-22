import React, { useMemo } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from "three";

export function SkillsChamber(props) {
  const { nodes, materials } = useGLTF('models/Sci-Fi_Chamber.gltf', true);
  
  const chamberColor = useTexture("textures/skillpage/Chamber_Colour_png.png");
  const chamberNormal = useTexture("textures/skillpage/Chamber_Normal.png");
  const chamberMetallicRoughness = useTexture("textures/skillpage/Chamber_Metalic_png-Chamber_Roughness_png.png");
  
  const gasTankColor = useTexture("textures/skillpage/Gas_Tank_Colour_png.png");
  const gasTankNormal = useTexture("textures/skillpage/Gas_Tank_Normal_png.png");
  const gasTankMetallicRoughness = useTexture("textures/skillpage/Gas_Tank_Metalic_png-Gas_Tank_Roughness_png.png");

  // Configure textures
  chamberColor.encoding = THREE.sRGBEncoding;
  chamberColor.flipY = false;
  chamberNormal.flipY = false;
  chamberMetallicRoughness.flipY = false;

  gasTankColor.encoding = THREE.sRGBEncoding;
  gasTankColor.flipY = false;
  gasTankNormal.flipY = false;
  gasTankMetallicRoughness.flipY = false;

  const chamberMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: chamberColor,
    normalMap: chamberNormal,
    metalnessMap: chamberMetallicRoughness,
    roughnessMap: chamberMetallicRoughness,
    metalness: 0.8,
    roughness: 0.4,
  }), [chamberColor, chamberNormal, chamberMetallicRoughness]);

  const gasTankMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: gasTankColor,
    normalMap: gasTankNormal,
    metalnessMap: gasTankMetallicRoughness,
    roughnessMap: gasTankMetallicRoughness,
    metalness: 0.9,
    roughness: 0.3,
  }), [gasTankColor, gasTankNormal, gasTankMetallicRoughness]);

  return (
    <group {...props} dispose={null}>
      <primitive object={nodes.Scene || nodes.scene} />
      {/* Apply materials to meshes - adjust based on your model structure */}
      {Object.values(nodes).map((node, index) => {
        if (node.isMesh) {
          // Apply appropriate material based on mesh name
          if (node.name.toLowerCase().includes('gas') || node.name.toLowerCase().includes('tank')) {
            node.material = gasTankMaterial;
          } else {
            node.material = chamberMaterial;
          }
        }
        return null;
      })}
    </group>
  )
}

useGLTF.preload('models/Sci-Fi_Chamber.gltf', true);
