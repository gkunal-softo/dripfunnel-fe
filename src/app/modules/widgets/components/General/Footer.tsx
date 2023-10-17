import {useIntl} from 'react-intl'
import '../styles/index.scss'
export const Footer = (props: any) => {
  const {formatMessage} = useIntl()
  return (
    <div
      className={`info d-flex font-size-${props.font} mt-auto m-24px ${
        props.font == '10' ? 'w-100' : ''
      }`}
    >
      <div className={`text-${props.color} me-auto`}>
        &copy; {new Date().getFullYear()} {formatMessage({id: 'DripFunnel'})}
      </div>
      <a
        href='https://www.dripfunnel.com/privacypolicy.html'
        target='_blank'
        className={`me-24px text-${props.color}`}
      >
        {formatMessage({id: 'Privacy Policy'})}
      </a>
      <a
        href='https://www.dripfunnel.com/termsofservice.html'
        target='_blank'
        className={`me-24px text-${props.color}`}
      >
        {formatMessage({id: 'Terms of use'})}
      </a>
      <a href='mailto:contact@dripfunnel.com' target='_blank' className={`text-${props.color}`}>
        {formatMessage({id: 'Support'})}
      </a>
    </div>
  )
}
