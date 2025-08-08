/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
// Start coding here

function Button(props) {
  return (
    <button
      css={css`
        padding: 16px;
        background-color: ${props.color};
        font-size: 20px;
        border-radius: 4px;
        color: white;
        width: 171px;
        height: 50px;
        gap: 8px;
      `}
    >
      {props.text}
    </button>
  );
}

export default Button;
