import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "@/components/chat/code-block";

/**
 * Renders assistant message content as GitHub-flavored markdown, routing
 * fenced code blocks through `CodeBlock` (which adds the language pill and
 * copy button) while leaving inline code to the plain `.md-prose code` style.
 */
export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="md-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code(props) {
            const { className, children, ...rest } = props;
            const isBlock = /language-/.test(className ?? "");
            if (!isBlock) {
              return (
                <code className={className} {...rest}>
                  {children}
                </code>
              );
            }
            return (
              <CodeBlock className={className}>{String(children)}</CodeBlock>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}