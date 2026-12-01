import type * as React from "react";
import { Button, Heading, Img, Link, Section, Text } from "react-email";
import { COLOR, RADIUS, SIZE, SPACE, TEXT, textOn } from "./theme.ts";
import type { EmailBlock, EmailBrand } from "./types.ts";

export interface BlockProps {
  /** The block to draw. */
  block: EmailBlock;
  /** The workspace brand: the logo, the color of the bar and the buttons. */
  brand: EmailBrand;
  /** The heading level of a heading block: 1 for the first one in the email, 2 after it. */
  level?: 1 | 2;
}

const body: React.CSSProperties = {
  margin: 0,
  color: COLOR.ink,
  fontSize: TEXT.body.size,
  lineHeight: TEXT.body["line-height"],
};

const small: React.CSSProperties = {
  margin: 0,
  color: COLOR.muted,
  fontSize: TEXT.small.size,
  lineHeight: TEXT.small["line-height"],
};

function Titled({ block }: { block: EmailBlock }) {
  const title = block.title ? (
    <strong>
      {block.href ? (
        <Link href={block.href} style={{ color: COLOR.ink, textDecoration: "underline" }}>
          {block.title}
        </Link>
      ) : (
        block.title
      )}
    </strong>
  ) : null;
  return (
    <Text style={body}>
      {title}
      {title && block.text ? <br /> : null}
      {block.text}
    </Text>
  );
}

/** One block of an email, in markup every client reads: tables, inline styles, no SVG. */
export function Block({ block, brand, level = 2 }: BlockProps) {
  switch (block.kind) {
    case "logo":
      return brand.logo ? (
        <Img src={brand.logo} alt={brand.name} height={SIZE.logo} />
      ) : (
        <Text style={{ ...body, fontWeight: 700 }}>{brand.name}</Text>
      );
    case "bar":
      return <Section style={{ height: SPACE["2"], background: brand.color }} />;
    case "heading":
      return (
        <Heading
          as={level === 1 ? "h1" : "h2"}
          style={{
            margin: 0,
            color: COLOR.ink,
            fontSize: TEXT.heading.size,
            lineHeight: TEXT.heading["line-height"],
            fontWeight: Number(TEXT.heading.weight),
          }}
        >
          {block.text}
        </Heading>
      );
    case "image": {
      const image = block.src ? (
        <Img src={block.src} alt={block.title ?? ""} width="100%" style={{ height: "auto" }} />
      ) : (
        <Section
          style={{
            background: COLOR.placeholder,
            padding: `${SPACE["12"]} ${SPACE["4"]}`,
            textAlign: "center",
          }}
        >
          <Text style={{ ...small, color: COLOR.ink }}>{block.title ?? "Image"}</Text>
        </Section>
      );
      return block.href && block.src ? <Link href={block.href}>{image}</Link> : image;
    }
    case "button":
      return (
        <Button
          href={block.href}
          style={{
            display: "inline-block",
            padding: `${SPACE["3"]} ${SPACE["5"]}`,
            borderRadius: RADIUS.sm,
            background: brand.color,
            color: textOn(brand.color),
            fontSize: TEXT.body.size,
            lineHeight: TEXT.body["line-height"],
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          {block.text}
        </Button>
      );
    case "date":
      return <Text style={{ ...small, fontWeight: 600 }}>{block.text}</Text>;
    case "item":
    case "columns":
      return <Titled block={block} />;
    default:
      return <Text style={body}>{block.text}</Text>;
  }
}
