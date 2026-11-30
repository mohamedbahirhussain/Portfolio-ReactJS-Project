import React from "react";
import HeroBgAnimation from "../HeroBgAnimation";
import {
  HeroContainer,
  HeroBg,
  HeroLeftContainer,
  Img,
  HeroRightContainer,
  HeroInnerContainer,
  TextLoop,
  Title,
  Span,
  SubTitle,
  ResumeButton,
  ExperienceText,
} from "./HeroStyle";
import HeroImg from "../../images/mohamedbahirhussain.jpg";
import Typewriter from "typewriter-effect";
import { Bio } from "../../data/constants";

const HeroSection = () => {
  // Sleek, compact override styles
  const compactBtnStyle = {
    padding: "10px 18px",
    fontSize: "14px",
    fontWeight: "600",
    borderRadius: "8px",
    maxWidth: "fit-content",
    letterSpacing: "0.3px",
  };

  const secondaryBtnStyle = {
    ...compactBtnStyle,
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(133, 76, 230, 0.6)",
    boxShadow: "none",
  };

  return (
    <div id="about">
      <HeroContainer>
        <HeroBg>
          <HeroBgAnimation />
        </HeroBg>
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Title>
              Hi, I am <br /> {Bio.name}
            </Title>
            <TextLoop>
              I am{" "}
              <Span>
                <Typewriter
                  options={{
                    strings: Bio.roles,
                    autoStart: true,
                    loop: true,
                  }}
                />
              </Span>
            </TextLoop>
            <ExperienceText>
              <span>4+</span> Years of Hands on Experience
            </ExperienceText>
            <SubTitle>{Bio.description}</SubTitle>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                alignItems: "center",
                marginTop: "8px",
              }}
            >
              <ResumeButton
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
                style={compactBtnStyle}
              >
                Check Resume
              </ResumeButton>

              <ResumeButton
                href={Bio.sce}
                target="_blank"
                rel="noopener noreferrer"
                style={secondaryBtnStyle}
              >
                Engineer Council Certificate
              </ResumeButton>
            </div>
          </HeroLeftContainer>

          <HeroRightContainer id="Right">
            <Img src={HeroImg} alt="hero-image" />
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  );
};

export default HeroSection;
