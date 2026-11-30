import React from "react";
import HeroBgAnimation from "../HeroBgAnimation";
import {
  HeroContainer,
  HeroBg,
  HeroLeftContainer,
  Img,
  HeroRightContainer,
  HeroInnerContainer,
  GreetingText,
  TextLoop,
  Title,
  Span,
  SubTitle,
  ButtonGroup,
  ResumeButton,
  SecondaryButton,
  ExperienceBadge,
} from "./HeroStyle";
import HeroImg from "../../images/mohamedbahirhussain.jpg";
import Typewriter from "typewriter-effect";
import { Bio } from "../../data/constants";

const HeroSection = () => {
  return (
    <div id="about">
      <HeroContainer>
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Title>
              <GreetingText>Hi, I am</GreetingText>
              {Bio.name}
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

            <ExperienceBadge>
              <span>4+</span> Years of Hands-on Experience
            </ExperienceBadge>

            <SubTitle>{Bio.description}</SubTitle>

            <ButtonGroup>
              <ResumeButton
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Resume
              </ResumeButton>

              <SecondaryButton
                href={Bio.sce}
                target="_blank"
                rel="noopener noreferrer"
              >
                Engineer Council Certificate
              </SecondaryButton>
            </ButtonGroup>
          </HeroLeftContainer>

          <HeroRightContainer id="Right">
            <HeroBg>
              <HeroBgAnimation />
            </HeroBg>
            <Img src={HeroImg} alt="hero-image" />
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  );
};

export default HeroSection;
