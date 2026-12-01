import {
  Body,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";
import { Block } from "./block.tsx";
import { COLOR, FONT_STACK, SIZE, SPACE, TEXT } from "./theme.ts";
import type { EmailBlock, EmailBrand } from "./types.ts";

export interface NewsletterProps {
  /** The subject line, also the title of the HTML document. */
  subject: string;
  /** The line the inbox shows after the subject; hidden in the body. */
  preview?: string;
  /** The workspace brand: logo, color, typeface and postal address. */
  brand: EmailBrand;
  /** The blocks from top to bottom. */
  blocks: EmailBlock[];
  /** The topic the reader subscribed to, named in the footer. */
  topic: string;
  /** The one-click unsubscribe page for this reader. */
  unsubscribeHref: string;
  /** The page where the reader chooses their topics. */
  preferencesHref: string;
  /** The language of the email, as a BCP 47 tag. */
  lang?: string;
}

type Group = { key: string; blocks: EmailBlock[] };

const groupColumns = (blocks: EmailBlock[]) =>
  blocks.reduce<Group[]>((groups, block, i) => {
    const last = groups.at(-1);
    if (
      block.kind === "columns" &&
      last?.blocks.length === 1 &&
      last.blocks[0]?.kind === "columns"
    ) {
      last.blocks.push(block);
    } else {
      groups.push({ key: block.id ?? String(i), blocks: [block] });
    }
    return groups;
  }, []);

const footer = {
  margin: 0,
  color: COLOR.muted,
  fontSize: TEXT.small.size,
  lineHeight: TEXT.small["line-height"],
};

/** A newsletter: the brand's blocks on one page, then the footer every email carries. */
export function Newsletter({
  subject,
  preview,
  brand,
  blocks,
  topic,
  unsubscribeHref,
  preferencesHref,
  lang = "en",
}: NewsletterProps) {
  const firstHeading = blocks.find((b) => b.kind === "heading");
  return (
    <Html lang={lang}>
      <Head>
        <title>{subject}</title>
      </Head>
      {preview ? <Preview useTitleTag={false}>{preview}</Preview> : null}
      <Body
        style={{
          margin: 0,
          padding: `${SPACE["6"]} 0`,
          background: COLOR.canvas,
          fontFamily: FONT_STACK[brand.font],
        }}
      >
        <Container style={{ maxWidth: SIZE.width, background: COLOR.paper, padding: SIZE.gutter }}>
          {groupColumns(blocks).map(({ key, blocks: group }) => (
            <Section key={key} style={{ paddingBottom: SPACE["6"] }}>
              {group.length === 2 ? (
                <Row>
                  {group.map((block, i) => (
                    <Column
                      key={block.id ?? i}
                      width="50%"
                      style={{
                        verticalAlign: "top",
                        [i === 0 ? "paddingRight" : "paddingLeft"]: SPACE["3"],
                      }}
                    >
                      <Block block={block} brand={brand} />
                    </Column>
                  ))}
                </Row>
              ) : (
                group.map((block, i) => (
                  <Block
                    key={block.id ?? i}
                    block={block}
                    brand={brand}
                    level={block === firstHeading ? 1 : 2}
                  />
                ))
              )}
            </Section>
          ))}
          <Hr style={{ margin: `0 0 ${SPACE["4"]}`, borderTop: `1px solid ${COLOR.line}` }} />
          <Text style={footer}>{`${brand.name}, ${brand.postalAddress}`}</Text>
          <Text style={footer}>
            {`You get this because you subscribed to ${topic}. `}
            <Link
              href={unsubscribeHref}
              style={{ color: COLOR.muted, textDecoration: "underline" }}
            >
              Unsubscribe
            </Link>
            {" or "}
            <Link
              href={preferencesHref}
              style={{ color: COLOR.muted, textDecoration: "underline" }}
            >
              choose topics
            </Link>
            .
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
