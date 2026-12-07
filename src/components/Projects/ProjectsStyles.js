import styled from 'styled-components';

export const Img = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  overflow: hidden;
`;

// Stands in for Img on cards that don't have a screenshot yet.
export const ImgPlaceholder = styled.div`
  width: 100%;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px 10px 0 0;
  background: linear-gradient(135deg, #13adc7 0%, #945dd6 100%);
  color: #fff;
  font-size: 2.4rem;
  font-weight: 600;
  letter-spacing: 2px;
`;

export const GridContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  // Every row is as tall as the tallest card, so all cards match in height
  grid-auto-rows: 1fr;
  padding: 3rem;
  justify-items: center;
  align-items: stretch;
  column-gap: 2rem;
  row-gap: 3rem;
  @media ${(props) => props.theme.breakpoints.sm} {
    display: flex;
    flex-direction: column;
    padding: 2rem;
    padding-bottom: 0;
  }
`;
export const BlogCard = styled.div`
  border-radius: 10px;
  box-shadow: 3px 3px 20px rgba(80, 78, 78, 0.5);
  width: 400px;
  // Column layout so the description can grow and the stack + buttons
  // line up along the bottom of every card
  display: flex;
  flex-direction: column;
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
  }
`;
export const TitleContent = styled.div`
  text-align: center;
  z-index: 20;
  width: 100%;
`;

export const HeaderThree = styled.h3`
  font-weight: 500;
  letter-spacing: 2px;
  color: #9cc9e3;
  padding: 0.5rem 0;
  margin-top: ${(props) => (props.$title ? '2.4rem' : '0')};
  font-size: ${(props) => (props.$title ? '3rem' : '2rem')};
`;

export const Hr = styled.hr`
  width: 50px;
  height: 3px;
  margin: 20px auto;
  border: 0;
  background: ${(props) =>
    props.colorAlt
      ? 'linear-gradient(270deg, #F46737 0%, #945DD6 100%)'
      : 'linear-gradient(270deg, #13ADC7 0%, #945DD6 100%)'};
`;

export const Intro = styled.div`
  width: 170px;
  margin: 0 auto;
  color: #dce3e7;
  font-family: 'Droid Serif', serif;
  font-size: 13px;
  font-style: italic;
  line-height: 18px;
`;

export const CardInfo = styled.p`
  width: 100%;
  padding: 0 50px;
  color: #e4e6e7;
  font-style: 2rem;
  line-height: 24px;
  margin-bottom: 2rem;
  flex-grow: 1;
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 3rem;
  }
`;

export const UtilityList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  justify-content: space-around;
  margin: 2.5rem 0;
`;

export const ExternalLinks = styled.a`
  color: #d4c0c0;
  font-size: 1.6rem;
  padding: 1rem 1.5rem;
  background: #6b3030;
  border-radius: 15px;
  transition: 0.5s;
  &:hover {
    background: #801414;
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 1rem 1.5rem;
  padding: 2rem;
`;
export const Tag = styled.li`
  color: #d8bfbf;
  font-size: 1.5rem;
`;

/* ── Featured project ─────────────────────────────────────────────
   One wide card above the grid. Same dark surface and shadow as the
   other cards, with the site's teal → purple gradient as a border so
   it reads as the lead project. */
export const FeaturedWrapper = styled.div`
  /* Full page width: break out of the centered layout container. */
  width: 100vw;
  margin-left: calc(50% - 50vw);
  padding: 3rem clamp(1.6rem, 4vw, 6.4rem) 0;
`;

export const FeaturedCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(36rem, 1fr);
  border-radius: 12px;
  border: 2px solid transparent;
  background:
    linear-gradient(${(props) => props.theme.colors.background1}, ${(props) => props.theme.colors.background1}) padding-box,
    linear-gradient(135deg, #13adc7 0%, #945dd6 100%) border-box;
  box-shadow: 3px 3px 20px rgba(80, 78, 78, 0.5);
  overflow: hidden;
  /* Stack below 1280px so the image never gets squeezed into a narrow column. */
  @media ${(props) => props.theme.breakpoints.xl} {
    grid-template-columns: 1fr;
  }
`;

export const FeaturedImgLink = styled.a`
  /* The graphic keeps its 16:10 shape (never cropped) and sits centered.
     Any extra height is filled by a blurred copy of the same image. */
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #070a19;
  &::before {
    content: '';
    position: absolute;
    inset: -40px;
    background: var(--featured-img) center / cover no-repeat;
    filter: blur(32px) brightness(0.55);
  }
  &:focus-visible {
    outline: 3px solid #13adc7;
    outline-offset: -3px;
  }
`;

export const FeaturedImg = styled.img`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center;
  /* Fade the top and bottom edges into the blurred fill behind it. */
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent);
  @media ${(props) => props.theme.breakpoints.xl} {
    -webkit-mask-image: none;
    mask-image: none;
  }
`;

export const FeaturedBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.6rem;
  padding: clamp(2.4rem, 3vw, 4.8rem);
  max-width: 72rem;
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 2.4rem;
  }
`;

export const FeaturedLabel = styled.p`
  align-self: flex-start;
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #13adc7 0%, #945dd6 100%);
  color: #fff;
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const FeaturedTitle = styled.h3`
  font-weight: 500;
  letter-spacing: 1px;
  color: #9cc9e3;
  font-size: 3.2rem;
  line-height: 1.2;
`;

export const FeaturedText = styled.p`
  color: #e4e6e7;
  font-size: 1.6rem;
  line-height: 2.6rem;
`;

export const HighlightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding-left: 2rem;
  color: #e4e6e7;
  font-size: 1.5rem;
  line-height: 2.2rem;
  li {
    list-style: disc outside;
  }
  li::marker {
    color: #13adc7;
  }
`;

export const FeaturedTags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.6rem;
  list-style: none;
  padding: 0;
`;

export const FeaturedLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-top: auto;
  padding-top: 0.8rem;
`;

export const PrimaryLink = styled.a`
  color: #fff;
  font-size: 1.6rem;
  font-weight: 600;
  padding: 1rem 1.6rem;
  border-radius: 15px;
  background: linear-gradient(135deg, #13adc7 0%, #945dd6 100%);
  transition: filter 0.3s;
  &:hover {
    filter: brightness(1.15);
  }
`;

export const FeaturedCredit = styled.p`
  color: #a0a8b3;
  font-size: 1.2rem;
  line-height: 1.8rem;
  a {
    color: inherit;
    text-decoration: underline;
  }
`;
