import {getLocation} from '../modules/auth/core/_requests'
import {CountryModel, TimeZoneType} from '../modules/profile/core/_models'
import {getCountry, getTimeZone} from '../modules/profile/core/_requests'

export const useFetchCountryAndTimeZone = () => {
  const fetchCountryAndTimeZone = async () => {
    try {
      const [
        {
          data: {data: locationDetails},
        },
        {
          data: {data: countries},
        },
        {
          data: {data: timezones},
        },
      ] = await Promise.all([getLocation(), getCountry(), getTimeZone()])

      const country = countries.find(
        (country: CountryModel) => country.country_code === locationDetails.countryCode
      )
      const timezoneId =
        timezones.find((timezone: TimeZoneType) => timezone.gmtDiff === locationDetails.offset)
          ?.timezoneId || null
      if (country) {
        return {countryId: country.countryId, timeZone: timezoneId}
      }
    } catch (err) {
      console.error(err)
    }
  }

  return {fetchCountryAndTimeZone}
}
