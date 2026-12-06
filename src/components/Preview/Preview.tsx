
import { useMemo } from "react";
import { RefreshCw, Eye } from "lucide-react";

interface PreviewProps {
  html: string;
  css: string;
  js: string;
}

function Preview({ html, css, js }: PreviewProps) {
  const previewDocument = useMemo(() => {
    const style = `<style>${css}</style>`;

    const script = `<script>${js.replace(
      /<\/script/gi,
      "<\\/script"
    )}<\/script>`;

    let document = html;

    if (/<\/head>/i.test(document)) {
      document = document.replace(
        /<\/head>/i,
        `${style}</head>`
      );
    } else {
      document = document.replace(
        /<body[^>]*>/i,
        (openingTag) => `${openingTag}${style}`
      );
    }

    if (/<\/body>/i.test(document)) {
      document = document.replace(
        /<\/body>/i,
        `${script}</body>`
      );
    } else {
      document += script;
    }

    return document;
  }, [html, css, js]);

  return (
    <section className="preview">
      <div className="preview-header">
        <div>
          <Eye size={16} />
          <span>PREVIEW</span>
        </div>

        <button
          onClick={() => {
            const frame = document.getElementById(
              "webide-preview"
            ) as HTMLIFrameElement | null;

            frame?.contentWindow?.location.reload();
          }}
          title="Refresh preview"
        >
          <RefreshCw size={15} />
        </button>
      </div>

      <iframe
        id="webide-preview"
        title="WebIDE Preview"
        srcDoc={previewDocument}
        sandbox="allow-scripts"
        className="preview-frame"
      />
    </section>
  );
}

export default Preview;
