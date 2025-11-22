import React, { useEffect, useRef, useMemo } from 'react'
import { motion } from "framer-motion-3d";
import { useGLTF, useTexture, useVideoTexture } from '@react-three/drei'

import * as THREE from "three";
import { useFrame } from '@react-three/fiber';

import { useMotionValue, animate } from 'framer-motion';

// Preload critical assets
useGLTF.preload('models/scene.gltf', true);

export function Office(props) {

  const { section } = props;
  const { nodes, materials } = useGLTF('models/scene.gltf', true);
  const texture = useTexture("textures/baked.png");
  const textureVSCode = useVideoTexture("textures/vscode.mp4", { start: false, muted: true, loop: true });
  const textureMatrixCode = useVideoTexture("textures/matrixscreen.mp4", { start: false, muted: true, loop: true });
  const textureTv = useVideoTexture("textures/codwarzonebgstatic.mp4", { start: false, muted: true, loop: true });
  const textureScreenR = useVideoTexture("textures/stockbg.mp4", { start: false, muted: true, loop: true });
  const texturePosterL = useTexture("textures/vayneposter.jpeg"); 
  const texturePosterR = useTexture("textures/suitbg.png"); 


  // Texture settings
  useEffect(() => {
    // Start video textures only when in section 0
    if (section === 0) {
      textureVSCode.image?.play?.();
      textureMatrixCode.image?.play?.();
      textureTv.image?.play?.();
      textureScreenR.image?.play?.();
    } else {
      textureVSCode.image?.pause?.();
      textureMatrixCode.image?.pause?.();
      textureTv.image?.pause?.();
      textureScreenR.image?.pause?.();
    }
  }, [section, textureVSCode, textureMatrixCode, textureTv, textureScreenR]);
  
  textureVSCode.flipY = false;

  textureTv.flipY = true; 
  textureTv.encoding = THREE.sRGBEncoding;


  texture.flipY = false;
  texture.encoding = THREE.sRGBEncoding;
  textureVSCode.encoding = THREE.sRGBEncoding;

  const textureMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    opacity: 1,
  }), [texture]);

  const textureOpacity = useMotionValue(0);

  useEffect(() => {
    animate(textureOpacity, section === 0 ? 1 : 0, {
      duration: 0.8,
    });
  }, [section]);

  useFrame(() =>{
    textureMaterial.opacity = textureOpacity.get();
  })

  return (
    <group {...props} dispose={null} scale={1.7}>
    <group name="Scene">
      <group name="Empty001" position={[0.049, 4.389, 0.827]} rotation={[Math.PI / 2, 0, 0]} />
      <group name="CharacterSpot" position={[0.108, 0.397, -0.187]} rotation={[-Math.PI, 0.288, -Math.PI]}>
      </group>
      <group name="Desk" position={[-0.236, 0.622, -0.674]}>
        <mesh name="Cube001" geometry={nodes.Cube001.geometry} material={textureMaterial} />
        <mesh name="Cube001_1" geometry={nodes.Cube001_1.geometry} material={textureMaterial} />
        <mesh name="Cube001_2" geometry={nodes.Cube001_2.geometry} material={textureMaterial} />
      </group>
      <mesh name="Shelfs" geometry={nodes.Shelfs.geometry} material={textureMaterial} position={[-0.236, 0.885, -0.674]} />
      <mesh name="PosterR" geometry={nodes.PosterR.geometry} material={textureMaterial} position={[-0.881, 1.264, -0.735]} rotation={[0, Math.PI / 2, 0]} />
      <mesh name="Tv" geometry={nodes.Tv.geometry} material={textureMaterial} position={[-0.746, 0.905, 0.009]} rotation={[0, Math.PI / 2, 0]} />
      <group name="Desktop" position={[-0.688, 0.799, -0.608]} rotation={[0, -0.404, 0]}>
        <mesh name="Cube011" geometry={nodes.Cube011.geometry} material={textureMaterial} />
        <mesh name="Cube011_1" geometry={nodes.Cube011_1.geometry} material={textureMaterial} />
        <mesh name="Cube011_2" geometry={nodes.Cube011_2.geometry} material={textureMaterial} />
        <mesh name="Cube011_3" geometry={nodes.Cube011_3.geometry} material={textureMaterial} />
        <mesh name="Cube011_4" geometry={nodes.Cube011_4.geometry} material={textureMaterial} />
        <mesh name="Cube011_5" geometry={nodes.Cube011_5.geometry} material={textureMaterial} />
        <mesh name="Cube011_6" geometry={nodes.Cube011_6.geometry} material={textureMaterial} />
        <mesh name="Cube011_7" geometry={nodes.Cube011_7.geometry} material={textureMaterial} />
        <mesh name="Cube011_8" geometry={nodes.Cube011_8.geometry} material={textureMaterial} />
        <mesh name="Cube011_9" geometry={nodes.Cube011_9.geometry} material={textureMaterial} />
      </group>
      <mesh name="Cylinder" geometry={nodes.Cylinder.geometry} material={textureMaterial} position={[-0.71, 0.854, -0.578]} rotation={[0, -0.404, -Math.PI / 2]} />
      <mesh name="Cylinder001" geometry={nodes.Cylinder001.geometry} material={textureMaterial} position={[-0.688, 0.661, -0.608]} rotation={[0, -0.404, 0]} />
      <group name="Ps5" position={[-0.657, 0.659, 0.542]}>
        <mesh name="Cylinder002" geometry={nodes.Cylinder002.geometry} material={textureMaterial} />
        <mesh name="Cylinder002_1" geometry={nodes.Cylinder002_1.geometry} material={textureMaterial} />
        <mesh name="Cylinder002_2" geometry={nodes.Cylinder002_2.geometry} material={textureMaterial} />
      </group>
      <group name="HeadsetHolder" position={[0.911, 0.657, -0.517]} rotation={[0, -0.293, 0]}>
        <mesh name="Cylinder003" geometry={nodes.Cylinder003.geometry} material={textureMaterial} />
        <mesh name="Cylinder003_1" geometry={nodes.Cylinder003_1.geometry} material={textureMaterial} />
      </group>
      <group name="Headset" position={[0.911, 0.8, -0.517]} rotation={[Math.PI / 2, 0, 0.293]}>
        <mesh name="Cylinder004" geometry={nodes.Cylinder004.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_1" geometry={nodes.Cylinder004_1.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_2" geometry={nodes.Cylinder004_2.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_3" geometry={nodes.Cylinder004_3.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_4" geometry={nodes.Cylinder004_4.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_5" geometry={nodes.Cylinder004_5.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_6" geometry={nodes.Cylinder004_6.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_7" geometry={nodes.Cylinder004_7.geometry} material={textureMaterial} />
        <mesh name="Cylinder004_8" geometry={nodes.Cylinder004_8.geometry} material={textureMaterial} />
      </group>
      <group name="Keyboard" position={[0.019, 0.659, -0.585]}>
        <mesh name="Cube015" geometry={nodes.Cube015.geometry} material={textureMaterial} />
        <mesh name="Cube015_1" geometry={nodes.Cube015_1.geometry} material={textureMaterial} />
        <mesh name="Cube015_2" geometry={nodes.Cube015_2.geometry} material={textureMaterial} />
        <mesh name="Cube015_3" geometry={nodes.Cube015_3.geometry} material={textureMaterial} />
        <mesh name="Cube015_4" geometry={nodes.Cube015_4.geometry} material={textureMaterial} />
        <mesh name="Cube015_5" geometry={nodes.Cube015_5.geometry} material={textureMaterial} />
      </group>
      <group name="Mouse" position={[0.356, 0.662, -0.583]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <mesh name="Cylinder005" geometry={nodes.Cylinder005.geometry} material={textureMaterial} />
        <mesh name="Cylinder005_1" geometry={nodes.Cylinder005_1.geometry} material={textureMaterial} />
      </group>
      <group name="SoundPadWall" position={[-0.891, 1.406, 0.604]} rotation={[0, Math.PI / 2, 0]}>
        <mesh name="Cube059" geometry={nodes.Cube059.geometry} material={textureMaterial} />
        <mesh name="Cube059_1" geometry={nodes.Cube059_1.geometry} material={textureMaterial} />
        <mesh name="Cube059_2" geometry={nodes.Cube059_2.geometry} material={textureMaterial} />
      </group>
      <group name="HexagonWall" position={[-0.802, 1.534, -0.886]} rotation={[Math.PI / 2, -Math.PI / 2, 0]}>
        <mesh name="Circle001" geometry={nodes.Circle001.geometry} material={textureMaterial} />
        <mesh name="Circle001_1" geometry={nodes.Circle001_1.geometry} material={textureMaterial} />
        <mesh name="Circle001_2" geometry={nodes.Circle001_2.geometry} material={textureMaterial} />
        <mesh name="Circle001_3" geometry={nodes.Circle001_3.geometry} material={textureMaterial} />
      </group>
      <group name="Speakers" position={[-0.798, 1.221, 0.009]} rotation={[0, Math.PI / 2, 0]}>
        <mesh name="Cube062" geometry={nodes.Cube062.geometry} material={textureMaterial} />
        <mesh name="Cube062_1" geometry={nodes.Cube062_1.geometry} material={textureMaterial} />
        <mesh name="Cube062_2" geometry={nodes.Cube062_2.geometry} material={textureMaterial} />
      </group>
      <group name="Lamp" position={[-0.651, 0.385, 0.846]} rotation={[0, Math.PI / 2, 0]}>
        <mesh name="Cube063" geometry={nodes.Cube063.geometry} material={textureMaterial} />
        <mesh name="Cube063_1" geometry={nodes.Cube063_1.geometry} material={textureMaterial} />
        <mesh name="Cube063_2" geometry={nodes.Cube063_2.geometry} material={textureMaterial} />
      </group>
      <mesh name="Mousepad" geometry={nodes.Mousepad.geometry} material={textureMaterial} position={[0.074, 0.65, -0.569]} />
      <group name="ControllerL" position={[-0.555, 0.667, 0.078]} rotation={[-2.96, 1.158, -1.737]}>
        <mesh name="Mesh002" geometry={nodes.Mesh002.geometry} material={textureMaterial} />
        <mesh name="Mesh002_1" geometry={nodes.Mesh002_1.geometry} material={textureMaterial} />
        <mesh name="Mesh002_2" geometry={nodes.Mesh002_2.geometry} material={textureMaterial} />
        <mesh name="Mesh002_3" geometry={nodes.Mesh002_3.geometry} material={textureMaterial} />
        <mesh name="Mesh002_4" geometry={nodes.Mesh002_4.geometry} material={textureMaterial} />
        <mesh name="Mesh002_5" geometry={nodes.Mesh002_5.geometry} material={textureMaterial} />
        <mesh name="Mesh002_6" geometry={nodes.Mesh002_6.geometry} material={textureMaterial} />
        <mesh name="Mesh002_7" geometry={nodes.Mesh002_7.geometry} material={textureMaterial} />
        <mesh name="Mesh002_8" geometry={nodes.Mesh002_8.geometry} material={textureMaterial} />
        <mesh name="Mesh002_9" geometry={nodes.Mesh002_9.geometry} material={textureMaterial} />
      </group>
      <group name="ControllerR" position={[-0.555, 0.667, -0.112]} rotation={[-0.284, 1.31, 1.846]}>
        <mesh name="Mesh021" geometry={nodes.Mesh021.geometry} material={textureMaterial} />
        <mesh name="Mesh021_1" geometry={nodes.Mesh021_1.geometry} material={textureMaterial} />
        <mesh name="Mesh021_2" geometry={nodes.Mesh021_2.geometry} material={textureMaterial} />
        <mesh name="Mesh021_3" geometry={nodes.Mesh021_3.geometry} material={textureMaterial} />
        <mesh name="Mesh021_4" geometry={nodes.Mesh021_4.geometry} material={textureMaterial} />
        <mesh name="Mesh021_5" geometry={nodes.Mesh021_5.geometry} material={textureMaterial} />
        <mesh name="Mesh021_6" geometry={nodes.Mesh021_6.geometry} material={textureMaterial} />
        <mesh name="Mesh021_7" geometry={nodes.Mesh021_7.geometry} material={textureMaterial} />
        <mesh name="Mesh021_8" geometry={nodes.Mesh021_8.geometry} material={textureMaterial} />
        <mesh name="Mesh021_9" geometry={nodes.Mesh021_9.geometry} material={textureMaterial} />
      </group>
      <mesh name="PosterL" geometry={nodes.PosterL.geometry} material={textureMaterial} position={[-0.881, 1.236, 0.8]} rotation={[0, Math.PI / 2, 0]} />

      <motion.group
        scale={[0, 0, 0]}
        animate={{
          scale: section === 0 ? 1 : 0,
        }}
        name="ScreenL" 
        position={[-0.224, 0.895, -0.644]} 
        rotation={[0, 0.438, 0]}
        
        >
        <mesh name="Cube067" geometry={nodes.Cube067.geometry} material={textureMaterial} />
        <mesh name="Cube067_1" geometry={nodes.Cube067_1.geometry} material={textureMaterial} />
        <mesh name="Cube067_2" geometry={nodes.Cube067_2.geometry} material={textureMaterial} />
      </motion.group>

      <group name="ScreenM" position={[0.239, 0.895, -0.746]}>
        <mesh name="Cube006" geometry={nodes.Cube006.geometry} material={textureMaterial} />
        <mesh name="Cube006_1" geometry={nodes.Cube006_1.geometry} material={textureMaterial} />
        <mesh name="Cube006_2" geometry={nodes.Cube006_2.geometry} material={textureMaterial} />
      </group>

      <group name="ScreenR" position={[0.708, 0.895, -0.658]} rotation={[0, -0.369, 0]}>
        <mesh name="Cube068" geometry={nodes.Cube068.geometry} material={textureMaterial} />
        <mesh name="Cube068_1" geometry={nodes.Cube068_1.geometry} material={textureMaterial} />
        <mesh name="Cube068_2" geometry={nodes.Cube068_2.geometry} material={textureMaterial} />
      </group>

      <mesh name="Chair" geometry={nodes.Chair.geometry} material={textureMaterial} position={[0.092, 0.119, -0.205]} rotation={[Math.PI / 2, 0, -2.965]} />
      <mesh name="ScreenHolderR" geometry={nodes.ScreenHolderR.geometry} position={[0.708, 0.895, -0.658]} rotation={[0, -0.369, 0]}> 
        <meshBasicMaterial map={textureScreenR} toneMapped={false} /> 
      </mesh>
      <mesh name="ScreenHolderM" geometry={nodes.ScreenHolderM.geometry} position={[0.239, 0.895, -0.746]} rotation={[0, 0, 0]}>
        <meshBasicMaterial map={textureVSCode} toneMapped={false} /> 
      </mesh>
      <mesh name="ScreenHolderL" geometry={nodes.ScreenHolderL.geometry} position={[-0.224, 0.895, -0.644]} rotation={[0, 0.438, 0]}>
        <meshBasicMaterial map={textureMatrixCode} toneMapped={false} /> 
      </mesh>
      <mesh name="TvScreenHolder" geometry={nodes.TvScreenHolder.geometry} position={[-0.746, 0.905, 0.009]} rotation={[0, Math.PI / 2, 0]}>
            <meshBasicMaterial map={textureTv} toneMapped={false} />
        </mesh>
      <mesh name="PosterRHolder" geometry={nodes.PosterRHolder.geometry} position={[-0.881, 1.264, -0.735]} rotation={[0, -Math.PI / 2, 0]}>
        <meshBasicMaterial map={texturePosterR} toneMapped={false} /> 
      </mesh>
      <mesh name="PosterLHolder" geometry={nodes.PosterLHolder.geometry} position={[-0.881, 1.236, 0.8]} rotation={[0, Math.PI / 2, 0]}>
        <meshBasicMaterial map={texturePosterL} toneMapped={false} /> 
      </mesh>

      <mesh name="Cube_1" geometry={nodes.Cube_1.geometry} material={textureMaterial} />
      <mesh name="Cube_2" geometry={nodes.Cube_2.geometry} material={textureMaterial} />
      <mesh name="Cube_3" geometry={nodes.Cube_3.geometry} material={textureMaterial} />
    </group>
  </group>
)
}

