import React from 'react';

import {
  BlogCard,
  CardInfo,
  ExternalLinks,
  GridContainer,
  HeaderThree,
  Hr,
  Tag,
  TagList,
  TitleContent,
  UtilityList,
  Img,
  ImgPlaceholder,
  FeaturedWrapper,
  FeaturedCard,
  FeaturedImgLink,
  FeaturedImg,
  FeaturedBody,
  FeaturedLabel,
  FeaturedTitle,
  FeaturedText,
  HighlightList,
  FeaturedTags,
  FeaturedLinks,
  PrimaryLink,
  FeaturedCredit,
} from './ProjectsStyles';
import {
  Section,
  SectionDivider,
  SectionTitle,
} from '../../styles/GlobalComponents';
import { featuredProject, projects } from '../../constants/constants';

const Featured = ({ project }) => {
  const { title, label, description, highlights, image, imageAlt, credit, tags, links } = project;
  const live = links.find((l) => l.primary) ?? links[0];
  return (
    <FeaturedWrapper>
      <FeaturedCard aria-labelledby='featured-title'>
        <FeaturedImgLink
          href={live.href}
          target='_blank'
          rel='noopener noreferrer'
          tabIndex={-1}
          style={{ '--featured-img': `url(${image})` }}
        >
          <FeaturedImg src={image} alt={imageAlt} />
        </FeaturedImgLink>
        <FeaturedBody>
          <FeaturedLabel>{label}</FeaturedLabel>
          <FeaturedTitle id='featured-title'>{title}</FeaturedTitle>
          <FeaturedText>{description}</FeaturedText>
          <HighlightList>
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </HighlightList>
          <FeaturedTags aria-label='Built with'>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </FeaturedTags>
          <FeaturedLinks>
            {links.map(({ label: text, href, primary }) => {
              const Link = primary ? PrimaryLink : ExternalLinks;
              return (
                <Link key={href} href={href} target='_blank' rel='noopener noreferrer'>
                  {text}
                </Link>
              );
            })}
          </FeaturedLinks>
          {credit && (
            <FeaturedCredit>
              {credit.text},{' '}
              <a href={credit.licenseUrl} target='_blank' rel='noopener noreferrer'>
                {credit.license}
              </a>
            </FeaturedCredit>
          )}
        </FeaturedBody>
      </FeaturedCard>
    </FeaturedWrapper>
  );
};

// The featured card sits between two sections so it can span the full page width;
// Section caps its content at 1040px and clips anything wider.
const Projects = () => (
  <>
  <Section nopadding id='projects'>
    <SectionDivider />
    <SectionTitle main>Projects </SectionTitle>
  </Section>
  {featuredProject && <Featured project={featuredProject} />}
  <Section nopadding>
    <GridContainer>
      {projects.map(
        ({ title, description, image, tags, source, visit, id }) => (
          <BlogCard key={id}>
            {image ? (
              <Img src={image} alt={title} />
            ) : (
              <ImgPlaceholder aria-hidden='true'>{title}</ImgPlaceholder>
            )}
            <TitleContent>
              <HeaderThree $title>{title}</HeaderThree>
              <Hr />
            </TitleContent>
            <CardInfo> {description} </CardInfo>
            <div>
              <TagList>
                {tags.map((tag, i) => (
                  <Tag key={i}>{tag}</Tag>
                ))}
              </TagList>
            </div>
            <UtilityList>
              {/* `visit` is the GitHub repo, `source` is the live site */}
              <ExternalLinks target='_blank' rel='noopener noreferrer' href={visit}>
                View Repo
              </ExternalLinks>
              {source && (
                <ExternalLinks target='_blank' rel='noopener noreferrer' href={source}>
                  View Site
                </ExternalLinks>
              )}
            </UtilityList>
          </BlogCard>
        )
      )}
    </GridContainer>
  </Section>
  </>
);

export default Projects;
