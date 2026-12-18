import styles from './RequestStatus.module.css'

export default function RequestStatus({ status, retry }) {
  if (status === 'error') {
    return (
      <div className={styles.status} role="alert">
        <p>Не удалось загрузить данные.</p>
        <button type="button" onClick={retry}>Повторить</button>
      </div>
    )
  }

  return <p className={styles.status} role="status">Загрузка…</p>
}
