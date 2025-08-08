// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

export function Alert(props) {
  const { text, color, icon } = props;
  return (
    <>
      <div
        css={css`
          background-color: ${color};
          width: 650px;
          height: 76px;
          border-radius: 10px;
          padding-right: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        `}
      >
        <img src={icon} css={css`padding-right: 8px;`}/>
        <span
          css={css`
            width: 545px;
            height: 33px;
            left: 177px;
            top: 594px;
            font-family: "Kanit";
            font-style: normal;
            font-weight: 700;
            font-size: 20px;
            line-height: 30px;
            color: #444444;
            display: flex;
            align-items: center;
            justify-content: flex-start;
          `}
        >
          {text}
        </span>
      </div>
    </>
  );
}
