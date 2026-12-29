import React, { ChangeEvent, ChangeEventHandler, useState } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import Translate, {translate} from '@docusaurus/Translate';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CurrencyInput from 'react-currency-input-field';
import {loadPaymentWidget} from '@site/src/utils/paymentWidget';

type WidgetStatus = 'ready' | 'loading' | 'failed';

function usePaymentWidget() {
  const [status, setStatus] = useState<WidgetStatus>('ready');

  /** Resolves to null when the widget is not available */
  async function getWidget() {
    setStatus('loading');
    try {
      const cp = await loadPaymentWidget();
      setStatus('ready');
      return new cp.CloudPayments();
    } catch {
      setStatus('failed');
      return null;
    }
  }

  return {status, getWidget};
}

function WidgetError({status}: {status: WidgetStatus}) {
  if (status !== 'failed') return null;
  return (
    <p role="alert" className={styles.donateError}>
      <Translate>Платёжная форма не загрузилась. Проверьте соединение и попробуйте ещё раз.</Translate>
    </p>
  );
}

// === Единовременная помощь
function PaymentSingleBtn() {

  const {status, getWidget} = usePaymentWidget();
  const [sum, setSum] = useState("1000");

  const handleChange = (value: string | undefined): void => {
    const sum = value === undefined ? 'undefined' : value;
    setSum(sum || ' ');
    // if (!value) {
    //   setClassName('');
    // } else if (Number.isNaN(Number(value))) {
    //   setErrorMessage('Please enter a valid number');
    //   setClassName('is-invalid');
    // } else {
    //   setClassName('is-valid');
    // }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    // console.log(+sum);
    const widget = await getWidget();
    if (!widget) return;
    widget.pay('auth', // или 'charge'
      { //options
        publicId: 'pk_3018668db11eb861d16c3d8a73bf1', //id из личного кабинета
        description: 'Помощь проекту ruarxive.org', //назначение
        amount: +sum, //сумма
        currency: 'RUB', //валюта
        // accountId: 'user@example.com', //идентификатор плательщика (необязательно)
        // invoiceId: '1234567', //номер заказа  (необязательно)
        // email: 'user@example.com', //email плательщика (необязательно)
        skin: 'mini', //дизайн виджета (необязательно)
        data: {
          myProp: 'myProp value'
        }
      },
      {
        onSuccess: function (options) { // success
            //действие при успешной оплате
        },
        onFail: function (reason, options) { // fail
            //действие при неуспешной оплате
        },
        onComplete: function (paymentResult, options) { //Вызывается как только виджет получает от api.cloudpayments ответ с результатом транзакции.
            //например вызов вашей аналитики Facebook Pixel
        }
      }
    );
    
    // console.log('SUBMIT. Value = ' + sum);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className={'row row--no-gutters margin-bottom--md'}>
        <div className={'col'}>
          <CurrencyInput
            placeholder="Введите сумму"
            defaultValue={1000}
            value={sum}
            allowDecimals={false}
            allowNegativeValue={false}
            suffix={' ₽'}
            decimalSeparator={','}
            groupSeparator={' '}
            maxLength={7}
            step={50}
            onValueChange={handleChange}
            className={styles.donateInput}
          />
        </div>
      </div>
      <div className={'row row--no-gutters'}>
        <div className={'col'}>
          <button type="submit" disabled={status === 'loading'} className={clsx('button button--primary button--lg', styles.donateBtn)}>
            <Translate>
              Поддержать проект
            </Translate>
          </button>
          <WidgetError status={status} />
        </div>
      </div>
    </form>
  )

}

// === Ежемесячная помощь
function PaymentMonthlyBtn() { 
  const {status, getWidget} = usePaymentWidget();
  const [sum, setSum] = useState("200");
  const [email, setEmail] = useState("");

  const handleChange = (value: string | undefined): void => {
    const sum = value === undefined ? 'undefined' : value;
    setSum(sum || ' ');
    // if (!value) {
    //   setClassName('');
    // } else if (Number.isNaN(Number(value))) {
    //   setErrorMessage('Please enter a valid number');
    //   setClassName('is-invalid');
    // } else {
    //   setClassName('is-valid');
    // }
  };

  const handleChange2 = (e: React.FormEvent<HTMLInputElement>): void => {
    // const email = "";
    setEmail({email: e.currentTarget.value});
    // console.log(email)
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const widget = await getWidget();
    if (!widget) return;
    widget.pay('auth', // или 'charge'
      { //options
        publicId: 'pk_3018668db11eb861d16c3d8a73bf1', //id из личного кабинета
        description: 'Ежемесячная помощь проекту ruarxive.org', //назначение
        amount: +sum, //сумма
        currency: 'RUB', //валюта
        requireEmail: true, //требование указать e-mail адрес пользователя в виджете
        accountId: email.email, //идентификатор плательщика (необязательно)
        // invoiceId: '1234567', //номер заказа  (необязательно)
        email: email.email, //email плательщика (необязательно)
        skin: "mini", //дизайн виджета (необязательно)
        data: {
          CloudPayments: {
            recurrent: {
              interval: 'Month',
              period: 1, 
            }
          }
        }
      },
      {
        onSuccess: function (options) { // success
            //действие при успешной оплате
        },
        onFail: function (reason, options) { // fail
            //действие при неуспешной оплате
        },
        onComplete: function (paymentResult, options) { //Вызывается как только виджет получает от api.cloudpayments ответ с результатом транзакции.
            //например вызов вашей аналитики Facebook Pixel
        }
      }
    );
    // console.log('SUBMIT. Value = ' + email.email+ '');
  }
  return (
    <form onSubmit={handleSubmit}>
      <div className={'row row--no-gutters margin-bottom--xs'}>
        <div className={'col'}>
          <CurrencyInput
            placeholder="Введите сумму"
            defaultValue={1000}
            value={sum}
            allowDecimals={false}
            allowNegativeValue={false}
            suffix={' ₽'}
            decimalSeparator={','}
            groupSeparator={' '}
            maxLength={7}
            step={50}
            onValueChange={handleChange}
            className={styles.donateInput}
          />
        </div>
      </div>
      <div className={'row row--no-gutters margin-bottom--md'}>
        <div className={'col'}>
          <label style={{color: 'black'}}>
            <Translate>E-mail</Translate><span style={{color: 'red'}}>*</span> <span className={styles.donateDisclaimer}>(<Translate>необходим для отмены подписки</Translate>)</span>
          </label>
          <input type="email" className={styles.donateInput} onChange={handleChange2} required/>
        </div>
      </div>
      <div className={'row row--no-gutters'}>
        <div className={'col'}>
          <button type="submit" disabled={status === 'loading'} className={clsx('button button--primary button--lg', styles.donateBtn)}><Translate>Поддерживать проект ежемесячно</Translate></button>
          <WidgetError status={status} />
        </div>
      </div>
    </form>
  )
}



// The widget is ready by the time the visitor presses the button
const preloadWidget = () => {
  loadPaymentWidget().catch(() => {});
};

export default function Donate(): JSX.Element {
  return (
    <div className={styles.donateCard} onPointerEnter={preloadWidget} onFocus={preloadWidget}>
      <div className={'card padding--md'}>{/*
        <div className={'card__header'}>
          <h3>Lorem Ipsum</h3>
        </div>*/}
        <div className={'card__body'}>
          <Tabs className={'tabs--block margin-bottom--lg'}>

            <TabItem 
              value="single" 
              label={
                translate({
                  message: 'Единовременно',
                  description: 'Single payment',
                })
              } 
              attributes={{className: styles.donateTabsItem}} 
              default
            >
              <PaymentSingleBtn></PaymentSingleBtn>
            </TabItem>

            <TabItem 
              value="monthly" 
              label={
                translate({
                  message: 'Ежемесячно',
                  description: 'Monthly payment',
                })
              } 
              attributes={{className: styles.donateTabsItem}}
            >
              <PaymentMonthlyBtn></PaymentMonthlyBtn>
            </TabItem>

            {/*<TabItem value="bank" label="Переводом" attributes={{className: styles.donateTabsItem}}>

            АНО "ИНФОКУЛЬТУРА"  
            ИНН 7702389486  
            Расчётный счёт 40703 810 8026 2000 0019 в АО "АЛЬФА-БАНК" Г МОСКВА  
            БИК 044525593   
            к/с 30101810200000000593  
            Назначение платежа: добровольный благотворительный взнос  

            </TabItem>*/}

          </Tabs>
        </div>
        <div className={'card__footer padding-top--none'}>
          <div className={styles.donateDisclaimer}>
            <p>
              Нажатие кнопки означает согласие с <a href="https://www.infoculture.ru/wp-content/uploads/2019/01/Publichnaja-oferta-dlja-pozhertvovanii-.docx" target="_blank" rel="noreferrer">договором оферты</a>
            </p>
            {/*<p>Вы также можете помочь проекту через банковский перевод по реквизитам:</p>
            <p>
              АНО "ИНФОКУЛЬТУРА" <br/>
              ИНН 7702389486 <br/>
              Расчётный счёт 40703 810 8026 2000 0019 в АО "АЛЬФА-БАНК" Г МОСКВА <br/>
              БИК 044525593  <br/>
              к/с 30101810200000000593 <br/>
              Назначение платежа: добровольный благотворительный взнос
            </p>*/}
          </div>
        </div>
      </div>
    </div>
  );
}
