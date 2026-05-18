import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...rest }) => (
      <h1
        className="heading-display mt-2 text-4xl text-balance text-[var(--fg)] sm:text-5xl"
        {...rest}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...rest }) => (
      <h2 className="heading-display mt-14 text-2xl text-[var(--fg)] sm:text-3xl" {...rest}>
        {children}
      </h2>
    ),
    h3: ({ children, ...rest }) => (
      <h3 className="mt-10 font-display text-xl font-extrabold text-[var(--fg)]" {...rest}>
        {children}
      </h3>
    ),
    p: ({ children, ...rest }) => (
      <p className="mt-5 text-[17px] leading-[1.75] text-[var(--fg)]" {...rest}>
        {children}
      </p>
    ),
    a: ({ href = "", children, ...rest }) => {
      const internal = href.startsWith("/") || href.startsWith("#");
      const cls =
        "text-brand-600 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600";
      return internal ? (
        <Link href={href} className={cls} {...rest}>
          {children}
        </Link>
      ) : (
        <a href={href} className={cls} rel="noreferrer noopener" target="_blank" {...rest}>
          {children}
        </a>
      );
    },
    ul: ({ children, ...rest }) => (
      <ul className="mt-5 list-disc space-y-2 pl-6 text-[var(--fg)] marker:text-brand-500" {...rest}>
        {children}
      </ul>
    ),
    ol: ({ children, ...rest }) => (
      <ol
        className="mt-5 list-decimal space-y-2 pl-6 text-[var(--fg)] marker:font-bold marker:text-brand-600"
        {...rest}
      >
        {children}
      </ol>
    ),
    blockquote: ({ children, ...rest }) => (
      <blockquote
        className="my-8 border-l-4 border-brand-500 bg-[var(--bg-elevated)] px-6 py-4 font-display text-lg italic text-[var(--fg)]"
        {...rest}
      >
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-12 border-[var(--border)]" />,
    code: ({ children, ...rest }) => (
      <code
        className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[0.92em] text-coral-600"
        {...rest}
      >
        {children}
      </code>
    ),
    img: (props) => {
      const { src, alt, width, height, ...rest } = props as ImageProps;
      if (!src) return null;
      return (
        <figure className="my-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-[var(--border)]">
            <Image
              src={src as string}
              alt={alt ?? ""}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
              {...rest}
            />
          </div>
          {alt && (
            <figcaption className="mt-2 text-center text-xs text-[var(--fg-muted)]">
              {alt}
            </figcaption>
          )}
        </figure>
      );
    },
    ...components,
  };
}
