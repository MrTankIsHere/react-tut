import React from 'react'
// import '../styles/Header.css'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
        <h3>Gian......</h3>
        <button className={styles.btn}> click gian </button>
    </div>
  )
}

export default Header