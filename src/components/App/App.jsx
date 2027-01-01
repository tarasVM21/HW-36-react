import { useEffect } from 'react';
import { fetchContacts } from '../../redux/operations';
import { useDispatch, useSelector } from 'react-redux';

import { ContactForm } from '../ContactForm/ContactForm';
import { ContactList } from '../ContactList/ContactList';
import { Filter } from '../Filter/Filter';

import {
  selectContacts,
  selectError,
  selectIsLoading,
} from '../../redux/selectors';

import css from './App.module.css';

export const App = () => {
  const contacts = useSelector(selectContacts);

  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <main className={css.container}>
      <div className={css.card}>
        <header className={css.header}>
          <nav className={css.projects} aria-label="Coursework">
            <a href="https://tarasvm21.github.io/HW-19-js/#group1">
              ← All projects
            </a>
            <span>HW 36 · Selectors</span>
          </nav>
          <h1 className={css.title}>Phonebook</h1>

          <p className={css.description}>
            Demo phonebook · Use fictional contacts only
          </p>
        </header>

        {isLoading && (
          <p role="status" className={css.notice}>
            Loading…
          </p>
        )}
        {error && (
          <div role="alert" className={css.notice}>
            {error}
            <button type="button" onClick={() => dispatch(fetchContacts())}>
              Reload contacts
            </button>
          </div>
        )}
        <fieldset disabled={isLoading || Boolean(error && !contacts.length)}>
          <section className={css.formSection}>
            <h2 className={css.subtitle}>Add new contact</h2>

            <ContactForm />
          </section>

          <section className={css.contactsSection}>
            <div className={css.contactsHeader}>
              <h2 className={css.subtitle}>Contacts</h2>

              <span className={css.counter}>{contacts.length}</span>
            </div>

            <Filter />

            {(!isLoading && !error) || contacts.length > 0 ? (
              <ContactList />
            ) : null}
          </section>
        </fieldset>
      </div>
    </main>
  );
};
