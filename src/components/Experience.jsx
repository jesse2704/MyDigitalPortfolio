import { motion } from "framer-motion-3d"
import { Office } from "./Office"; 
import { Avatar } from "./Avatar";
import { Projects } from "./Projects";
import { Background } from "./Background";
import { SkillsChamber } from "./SkillsChamber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial, useScroll, PerformanceMonitor } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { animate, useMotionValue } from "framer-motion";
import { useEffect, useState, useRef, memo } from "react";
import * as THREE from "three";
import { framerMotionConfig } from "../config";

const ExperienceComponent = (props) => {
  const { menuOpened } = props;
  const { viewport, gl } = useThree()
  const data = useScroll();
  const [dpr, setDpr] = useState(1.5);

  const isMobile = window.innerWidth < 768;
  const responsiveRatio = viewport.width / 12;
  const officeScaleRatio = Math.max(0.5, Math.min(0.9 * responsiveRatio));

  const [section, setSection] = useState(0);

  const cameraPositionX = useMotionValue();
  const cameraLookAtX = useMotionValue();

  useEffect(() => {
    animate(cameraPositionX, menuOpened ? -5 : 0, {
      ...framerMotionConfig});
    animate(cameraLookAtX, menuOpened ? 5 : 0, {
      ...framerMotionConfig});
  }, [menuOpened]);

  const characterContainerAboutRef = useRef();

  const [characterAnimation, setCharacterAnimation] = useState("Typing");
  useEffect(() => {
    setCharacterAnimation("Falling");
    setTimeout(() => {
      setCharacterAnimation(section === 0 ? "Typing" : "Standing");
    }, 600)
  }, [section])

  const characterGroup = useRef();

  useFrame((state) => {
    let curSection = Math.floor(data.scroll.current * data.pages);

    if (curSection > 3) {
      curSection = 3;
    }

    if (curSection !== section) {
      setSection(curSection);
    }
    state.camera.position.x =cameraPositionX.get();
    state.camera.lookAt(cameraLookAtX.get(), 0, 0);
    

    // const position = new THREE.Vector3();
    if (section === 0)  characterContainerAboutRef.current.getWorldPosition(characterGroup.current.position);
    // console.log([position.x, position.y, position.z]);

    // const quaternion = new THREE.Quaternion();
    // characterContainerAboutRef.current.getWorldQuaternion(quaternion);
    // const euler = new THREE.Euler();
    // euler.setFromQuaternion(quaternion, "XYZ");

    // console.log([euler.x, euler.y, euler.z]);
  });

  return (
    <>
      <PerformanceMonitor onIncline={() => setDpr(2)} onDecline={() => setDpr(1)}>
      <Background />
      <motion.group
        ref={characterGroup}
        rotation={[-3.141592653589793, 1.0733981633974485, 3.141592653589793]}
        scale={[officeScaleRatio, officeScaleRatio, officeScaleRatio]}
        animate={"" + section}
        transition={{
          duration: 0.6,
        }}
        variants={{
          0: {
            scaleX: officeScaleRatio + 0.1,
            scaleY: officeScaleRatio + 0.1,
            scaleZ: officeScaleRatio + 0.1,
          },
          1: {
            y: -viewport.height + 0.2,
            x: isMobile ? 0.3 : 0,
            z: 1,
            rotateX: 0,
            rotateY: isMobile ? -Math.PI / 2 : 0,
            rotateZ: 0,
            scaleX: isMobile ? 1.5 : 1,
            scaleY: isMobile ? 1.5 : 1,
            scaleZ: isMobile ? 1.5 : 1,
          },
          2: {
            x: isMobile ? -1.4 : -2,
            y: -viewport.height * 2 + 0.5,
            z: 0,
            rotateX: 0,
            rotateY: Math.PI / 2,
            rotateZ: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
          },
          3: {
            y: -viewport.height * 3 + 1,
            x: 0.24,
            z: 8.5,
            rotateX: 0,
            rotateY: -Math.PI / 4,
            rotateZ: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
          }
        }}
      >
        <Avatar animation={characterAnimation} wireframe={section === 1} />
      </motion.group>
      
      <ambientLight intensity={1} />
      <motion.group
        position={[
          isMobile ? 0 : 1.5 * officeScaleRatio, 
          isMobile ? -viewport.height / 6 : 2, 3]}
        scale={[
          officeScaleRatio,
          officeScaleRatio,
          officeScaleRatio,
        ]}
        rotation-y={-Math.PI / 4}
        animate={{
          y: isMobile ? -viewport.height / 6 : 0,
        }}
      >
        <Office section={section} />
        <group
        ref={characterContainerAboutRef} 
        name="CharacterSpot" 
        scaleX={0.300}
        position={[0.108, 0.304, -0.270]} 
        rotation={[-Math.PI, 0.288, -Math.PI]} 
        scale={1.136} 
        >
        </group >
      </motion.group>

      {/* Skills - Sci-Fi Chamber */}
      <motion.group 
        position={[0, -viewport.height - 2, 0]}
        scale={[1.5, 1.5, 1.5]}
        animate={{
          x: section === 1 ? 0 : -50,
          y: section === 1 ? -viewport.height - 2 : -viewport.height - 12,
          z: section === 1 ? 0 : -20,
        }}
        transition={{
          duration: 0.8,
        }}
      >
        <SkillsChamber />
        
        {/* Additional Lighting for Chamber */}
        {section === 1 && (
          <>
            <pointLight position={[-5, 3, 2]} intensity={2} color="#00d4ff" distance={15} />
            <pointLight position={[5, 3, 2]} intensity={2} color="#00d4ff" distance={15} />
            <spotLight 
              position={[0, 8, 0]} 
              angle={0.6} 
              penumbra={0.5} 
              intensity={1.5} 
              color="#ffffff"
              castShadow
            />
            <ambientLight intensity={0.3} color="#4a90e2" />
          </>
        )}
      </motion.group>

      <Projects />
      </PerformanceMonitor>
    </>
  );
};

export const Experience = memo(ExperienceComponent);
