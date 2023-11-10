import {useEffect} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {verifyRegister} from '../core/_requests'
import {useAuth} from '../core/Auth'
import {toast} from 'react-toastify'
import {useIntl} from 'react-intl'

export const VerifyRegistration = () => {
  const {registerToken} = useParams()
  const {saveAuth, setUserToken, setNewTeam, userToken, logout} = useAuth()
  const navigate = useNavigate()
  const {formatMessage} = useIntl()

  // useEffect(() => {
  //   if (userToken) {
  //     logout()
  //     document.location.reload()
  //   }
  // }, [userToken])

  useEffect(() => {
    const verifyRegistration = async (registerToken: any) => {
      try {
        const {
          data: {data: token, success, data, errors},
        } = await verifyRegister(registerToken)
        if (success) {
          await saveAuth(token)
          setUserToken(data.token)
          setNewTeam(false)
          navigate('/onboarding/')
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
          await saveAuth(undefined)
          navigate('/')
        }
      } catch (error) {
        console.error(error)
      }
    }
    if (registerToken) {
      verifyRegistration(registerToken)
    } else {
      console.log('token is not rendering')
    }

    //   if (registerToken&&!userToken) {
    //     verifyRegistration(registerToken)
    //   } else {
    //     console.log('token is not rendering')
    //   }
    // }, [registerToken,userToken])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return null
}
