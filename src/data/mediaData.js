function responsiveImage(name, width, height, widths) {
  const variants = widths.map((variantWidth) => ({
    width: variantWidth,
    url: `/media/v1/${name}-${variantWidth}.webp`,
  }))
  const largest = variants.at(-1)

  return {
    src: largest.url,
    srcSet: variants
      .map((variant) => `${variant.url} ${variant.width}w`)
      .join(', '),
    width,
    height,
  }
}

export const media = {
  logo: responsiveImage('logo', 1123, 632, [320, 640, 960]),
  coachLogan: responsiveImage('coach-logan', 1920, 2400, [480, 960, 1440]),
  groupClasses: responsiveImage('group-classes', 5712, 4284, [640, 1280, 1920]),
  coachEmily: responsiveImage('coach-emily', 1797, 2396, [480, 800, 1200]),
  coachJordanAdams: responsiveImage(
    'coach-jordan-adams',
    600,
    600,
    [480, 600],
  ),
  coachMandy: responsiveImage('coach-mandy', 1832, 2442, [480, 800, 1200]),
  coachValerie: responsiveImage(
    'coach-valerie',
    1280,
    1280,
    [480, 800, 1200],
  ),
  coachLindsey: responsiveImage(
    'coach-lindsey',
    1170,
    1482,
    [480, 800, 1170],
  ),
  coachMichael: responsiveImage(
    'coach-michael',
    2884,
    2826,
    [480, 800, 1200],
  ),
}
