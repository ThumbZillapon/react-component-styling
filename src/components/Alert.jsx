/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';


function Alert(props) {
    return(
    <div
      css={css`
        display: flex;
        align-items: center;
        padding: 16px 20px;
        background-color: ${props.color};
        font-size: 20px;
        font-weight: bold;
        border-radius: 25px;
        color: black;
        width: 650px;
        height: 50px;
        gap: 12px;
      `}
    >
      <img 
        src={props.icon} 
        alt="Alert icon" 
        css={css`
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          padding: 10px 5px 10px 0px;
        `}
      />
      <span>{props.text}</span>
    </div>
    )
}

export default Alert;
