// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

export function Button(props) {
  const { text, color } = props;
  return (
    <>
      <div>
        <button
          css={css`
            background-color: ${color};
            width: 171.19px;
            height: 50px;
            border-radius: 4px;
            padding-left: 16px;
            padding-right: 16px;
            gap: 8px;
          `}
        >
          {text}
        </button>
      </div>
    </>
  );
}
