import styled, { keyframes } from "styled-components";

export const HeroContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  display: flex;
  justify-content: center;
  position: relative;
  width: 100%;
  padding: 100px 6%;
  z-index: 1;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);

  @media (max-width: 960px) {
    padding: 75px 24px;
  }
  @media (max-width: 640px) {
    padding: 40px 16px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1650px;
  gap: 36px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 28px;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1.5;
  width: 100%;
  order: 1;

  @media (max-width: 960px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const HeroRightContainer = styled.div`
  position: relative;
  flex: 0.7;
  width: 100%;
  display: flex;
  order: 2;
  justify-content: flex-start;
  align-items: center;
  padding-left: 16px;
  gap: 12px;

  @media (max-width: 960px) {
    order: 1;
    justify-content: center;
    padding-left: 0;
    margin-bottom: 60px;
  }
  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 600px;
  height: 600px;
  top: 50%;
  left: 241px;
  transform: translate(-50%, calc(-50% - 40px));
  z-index: 0;
  pointer-events: none;

  & > div {
    width: 100%;
    height: 100%;
  }

  @media (max-width: 960px) {
    left: 50%;
    transform: translate(-50%, -50%);
    width: 520px;
    height: 520px;
  }
  @media (max-width: 768px) {
    width: 460px;
    height: 460px;
  }
  @media (max-width: 640px) {
    width: 360px;
    height: 360px;
  }
`;

export const Img = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  max-width: 450px;
  max-height: 450px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 0 0 35px rgba(133, 76, 230, 0.25);
  object-fit: cover;
  margin-top: -80px;

  @media (max-width: 960px) {
    margin-top: 0;
  }
  @media (max-width: 768px) {
    max-width: 360px;
    max-height: 360px;
  }
  @media (max-width: 640px) {
    max-width: 280px;
    max-height: 280px;
  }
`;

export const GreetingText = styled.span`
  display: block;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 6px;

  @media (max-width: 640px) {
    font-size: 16px;
  }
`;

export const Title = styled.div`
  font-weight: 800;
  font-size: 64px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.15;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
  white-space: nowrap;

  @media (max-width: 1200px) {
    font-size: 54px;
    white-space: normal;
  }
  @media (max-width: 960px) {
    text-align: center;
    font-size: 46px;
  }
  @media (max-width: 640px) {
    font-size: 36px;
  }
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: 38px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.35;
  margin-bottom: 20px;

  @media (max-width: 960px) {
    text-align: center;
    justify-content: center;
    font-size: 28px;
  }
  @media (max-width: 640px) {
    font-size: 22px;
    margin-bottom: 16px;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
`;

const fadeInUp = keyframes`
  0% {
    opacity: 0;
    transform: translateY(14px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseGlow = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.35);
    opacity: 0.65;
  }
`;

/* Sleek glass pill badge instead of oversized stacked text */
export const ExperienceBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 22px;
  margin-bottom: 26px;
  border-radius: 50px;
  background: rgba(133, 76, 230, 0.12);
  border: 1px solid rgba(133, 76, 230, 0.45);
  backdrop-filter: blur(8px);
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  animation: ${fadeInUp} 0.8s ease-out;

  &::before {
    content: "";
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ theme }) => theme.primary};
    box-shadow: 0 0 12px ${({ theme }) => theme.primary};
    animation: ${pulseGlow} 2s infinite ease-in-out;
  }

  & span {
    color: ${({ theme }) => theme.primary};
    font-weight: 800;
    font-size: 22px;
  }

  @media (max-width: 640px) {
    font-size: 16px;
    padding: 8px 16px;
    & span {
      font-size: 18px;
    }
  }
`;

/* Styled bio description with left accent bar for visual structure */
export const SubTitle = styled.div`
  font-size: 22px;
  line-height: 1.75;
  letter-spacing: 0.2px;
  margin-bottom: 42px;
  max-width: 920px;
  padding-left: 20px;
  border-left: 3px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.text_primary + 99};

  @media (max-width: 960px) {
    text-align: center;
    font-size: 19px;
    padding-left: 0;
    border-left: none;
  }
  @media (max-width: 640px) {
    font-size: 16px;
    line-height: 1.65;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  align-items: center;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ResumeButton = styled.a`
  appearance: button;
  text-decoration: none;
  width: auto;
  min-width: 215px;
  padding: 15px 32px;
  text-align: center;
  color: ${({ theme }) => theme.white};
  border-radius: 14px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s ease-in-out;
  background: linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );

  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 10px 25px rgba(133, 76, 230, 0.45);
  }

  @media (max-width: 640px) {
    width: 100%;
    padding: 13px 22px;
    font-size: 16px;
  }
`;

export const SecondaryButton = styled(ResumeButton)`
  background: rgba(255, 255, 255, 0.04);
  border: 1.5px solid rgba(133, 76, 230, 0.65);
  backdrop-filter: blur(6px);

  &:hover {
    background: rgba(133, 76, 230, 0.16);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 8px 22px rgba(133, 76, 230, 0.25);
  }
`;
