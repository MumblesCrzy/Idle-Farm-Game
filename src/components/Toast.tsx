import InlineIcon from './InlineIcon';
import { ICON_IDEA } from '../config/assetPaths';
import { announce } from '../utils/announcer';
import { useEffect, useRef, memo, type FC } from 'react';
import styles from './Toast.module.css';

interface ToastProps {
  message: string;
  duration?: number; // Duration in milliseconds
  type?: 'success' | 'error' | 'info';
  /** A picture to show in place of the type's mark */
  icon?: string;
  visible: boolean;
  onClose: () => void;
}

const Toast: FC<ToastProps> = memo(({
  message, 
  duration = 3000, 
  type = 'success', 
  visible, 
  onClose,
  icon
}) => {
  // Keep the latest onClose without restarting the timer. Callers often pass a new arrow on
  // every render, and the game re-renders every tick, so a timer tied to onClose never ran out.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Close after the duration, counted again for each new message
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onCloseRef.current();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration, message]);

  // Screen readers hear each toast as it appears
  useEffect(() => {
    if (visible && message) announce(message);
  }, [visible, message]);
  
  if (!visible) return null;
  
  return (
    <div className={`${styles.toast} ${styles[type]} ${styles.show}`} onClick={onClose}>
      <div className={styles.content}>
        <span className={styles.icon}>
          {icon ? <InlineIcon src={icon} size={22} /> : (
            <>
              {type === 'success' && '✓'}
              {type === 'error' && '✗'}
              {type === 'info' && <InlineIcon src={ICON_IDEA} size={22} />}
            </>
          )}
        </span>
        <span className={styles.message}>{message}</span>
      </div>
      <div className={styles.progress}>
        <div key={message} className={styles.progressBar} style={{ animationDuration: `${duration}ms` }} />
      </div>
    </div>
  );
});

Toast.displayName = 'Toast';

export default Toast;