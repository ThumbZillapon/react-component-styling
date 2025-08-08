/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function AlertMessage(props){
    const { bgColor, message, icon } = props
    return (
        <div
        css={css`
          border-radius: 5px;
          background-color: ${bgColor};
          display: flex;
          align-items: start;
          justify-content: start;
          color: gray;
          font-size: 20px;
          font-weight: bold;
          padding: 20px;
        `}
      >
        <img src={icon}/> 
        {message}
      </div>
    )
}

// Icon components for each alert type
const ErrorIcon = () => (
  <div
    css={css`
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color:rgb(252, 105, 119);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 12px;
      font-weight: bold;
      margin-right: 12px;
    `}
  >
    ☹
  </div>
);

const WarningIcon = () => (
  <div
    css={css`
      width: 20px;
      height: 20px;
      background-color: #ffc107;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #856404;
      font-size: 12px;
      font-weight: bold;
      margin-right: 12px;
      clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    `}
  >
    !
  </div>
);

const InfoIcon = () => (
  <div
    css={css`
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: #ffc107;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #856404;
      font-size: 12px;
      font-weight: bold;
      margin-right: 12px;
    `}
  >
    !
  </div>
);

const SuccessIcon = () => (
  <div
    css={css`
      width: 20px;
      height: 20px;
      background-color: #ff69b4;
      border: 1px solid #000;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 12px;
      font-weight: bold;
      margin-right: 12px;
    `}
  >
    ✓
  </div>
);

export function Alert({ type = 'info', children }) {
  const getAlertStyles = () => {
    switch (type) {
      case 'error':
        return css`
          background-color: #f8d7da;
          border: 1px solid #28a745;
          color: #721c24;
        `;
      case 'warning':
        return css`
          background-color: #fff3cd;
          color: #856404;
        `;
      case 'info':
        return css`
          background-color: #fff8dc;
          color: #856404;
        `;
      case 'success':
        return css`
          background-color: #d4edda;
          color: #155724;
        `;
      default:
        return css`
          background-color: #fff8dc;
          color: #856404;
        `;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'error':
        return <ErrorIcon />;
      case 'warning':
        return <WarningIcon />;
      case 'info':
        return <InfoIcon />;
      case 'success':
        return <SuccessIcon />;
      default:
        return <InfoIcon />;
    }
  };

  return (
    <div
      css={css`
        display: flex;
        align-items: center;
        padding: 12px 16px;
        border-radius: 6px;
        margin-bottom: 12px;
        font-size: 14px;
        font-weight: 500;
        ${getAlertStyles()}
      `}
    >
      {getIcon()}
      <span>{children}</span>
    </div>
  );
}

// Pre-configured alert components
export const ErrorAlert = () => (
  <Alert type="error">This is error alert box</Alert>
);

export const WarningAlert = () => (
  <Alert type="warning">This is warning alert box</Alert>
);

export const InfoAlert = () => (
  <Alert type="info">This is info alert box</Alert>
);

export const SuccessAlert = () => (
  <Alert type="success">This is success alert box</Alert>
);

export default Alert;
