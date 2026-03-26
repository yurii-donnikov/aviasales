import React from 'react';
import style from '../../modal/style.module.scss';
import { useFormik } from 'formik';
import clsx from 'clsx';

interface IModalForm {
  setActiveMainWindow: React.Dispatch<React.SetStateAction<boolean>>;
  closedModal: () => void;
}

function ModalForm({ setActiveMainWindow, closedModal }: IModalForm) {
  const formik = useFormik({
    initialValues: {
      name: '',
      surname: '',
      telephone: '',
      email: '',
      passport: '',
    },
    onSubmit: () => {
      setActiveMainWindow(false);
      closedModal();
      formik.resetForm();
    },
  });
  return (
    <div className={clsx(style.modal__window)}>
      <form className={clsx(style.input__wrapper)} onSubmit={formik.handleSubmit}>
        <h2>Купить билет</h2>
        <label className={clsx(style.label)} htmlFor='name'>
          name
        </label>
        <input
          className={clsx(style.input)}
          placeholder='Ivan'
          type='text'
          id='name'
          required
          pattern='[/^[a-zA-Zа-яёА-ЯЁ]+$/u]'
          name='name'
          onChange={formik.handleChange}
          value={formik.values.name}
        />
        <label className={clsx(style.label)} htmlFor='surname'>
          surname
        </label>
        <input
          className={clsx(style.input)}
          placeholder='Ivanov'
          type='text'
          id='surname'
          required
          pattern='[/^[a-zA-Zа-яёА-ЯЁ]+$/u]'
          name='surname'
          onChange={formik.handleChange}
          value={formik.values.surname}
        />
        <label className={clsx(style.label)} htmlFor='telephone'>
          telephone
        </label>
        <input
          className={clsx(style.input)}
          placeholder='+380660011012'
          type='text'
          id='telephone'
          required
          pattern='(?:\+|\d)[\d\-\(\) ]{5,}\d'
          name='telephone'
          onChange={formik.handleChange}
          value={formik.values.telephone}
        />
        <label className={clsx(style.label)} htmlFor='email'>
          email
        </label>
        <input
          className={clsx(style.input)}
          placeholder='ivanov@gmail.com'
          type='text'
          id='email'
          required
          pattern='^[-\w.]+@([A-z0-9][-A-z0-9]+\.)+[A-z]{2,4}$'
          name='email'
          onChange={formik.handleChange}
          value={formik.values.email}
        />
        <label className={clsx(style.label)} htmlFor='passport'>
          passport
        </label>
        <input
          className={clsx(style.input)}
          placeholder='AA010101AA'
          type='text'
          id='passport'
          required
          pattern='[/[a-zA-Z0-9А-Яа-я_\S]/]'
          name='passport'
          onChange={formik.handleChange}
          value={formik.values.passport}
        />
        <button type='submit'>send</button>
      </form>
    </div>
  );
}

export default ModalForm;
