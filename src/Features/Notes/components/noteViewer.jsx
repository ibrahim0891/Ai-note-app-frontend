import React from "react";
import ReactMarkdown from "react-markdown";

export function NoteViewer({ props,
    content}) {
    return <ReactMarkdown components={{
        h1: ({
            node,
            ...props
        }) => <h1 className="text-2xl font-bold my-4" {...props} />,
        h2: ({
            node,
            ...props
        }) => <h2 className="text-xl font-semibold my-3" {...props} />,
        h3: ({
            node,
            ...props
        }) => <h3 className="text-lg font-medium my-2" {...props} />,
        p: ({
            node,
            ...props
        }) => <p className="text-base leading-relaxed my-2 " {...props} />,
        ul: ({
            node,
            ...props
        }) => <ul className="list-disc ml-6 my-2" {...props} />,
        li: ({
            node,
            ...props
        }) => <li className="my-1" {...props} />,
        ol: ({
            node,
            ...props
        }) => <ol className='list-decimal ml-6 my-2 font-bold' {...props} />,
        strong: ({
            node,
            ...props
        }) => <strong className="font-bold" {...props} />
    }}>
        {content}
    </ReactMarkdown>;
}
