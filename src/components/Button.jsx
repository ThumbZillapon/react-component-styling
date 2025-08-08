/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Button(props) {
    const { bgColor } = props
    return (
    <button
      css={css`
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 500;
        color: #ffffff;
        min-width: 120px;
        height: 48px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.05s ease;
        user-select: none;
        background-color: ${bgColor};

        &:active {
          transform: translateY(1px);
        }
      `}
    >
      Large
    </button>
  );
}
