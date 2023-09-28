import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import {KTSVG} from '../../../../_metronic/helpers'
import {Dropdown, Image} from 'react-bootstrap'
import '../styles/leads.scss'
import {filterList} from '../core/_constants'
const LeadFilter = ({
  searchLead,
  setSearchLead,
}: {
  searchLead: string
  setSearchLead: React.Dispatch<React.SetStateAction<string>>
}) => {
  const [leadFilter, setLeadFilter] = useState(false)
  const [selectedCampaign, setSelectedCampaign] = useState('')
  let campaignList = [
    {campaignId: 1, campaignName: 'first campaign'},
    {campaignId: 2, campaignName: ' campaign'},
    {campaignId: 3, campaignName: 'first paign'},
  ]

  const {formatMessage} = useIntl()
  console.log()
  const handleChangeCampaign = (value: number) => {}
  const handleFilter = () => {}

  return (
    <>
      <div className='col-12 row d-flex  pt-3 ms-0 mt-2'>
        <div className='align-self-center col-lg-5 col-md-5 col-xl-5 col-12 d-flex ps-0'>
          <div className='w-50'>
            <select
              name=''
              id=''
              className=' form-select mb-3 height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer'
              onChange={(e) => handleChangeCampaign(parseInt(e.target.value))}
              value={selectedCampaign}
            >
              {campaignList?.map(({campaignId, campaignName}: any) => (
                <option value={campaignId} key={campaignId}>
                  {campaignName}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className='col-lg-7 col-md-7 col-xl-7 col-12  d-flex justify-content-end mb-3 pe-0 gap-3'>
          <div className='height-36px border bg-white d-flex align-items-center rounded'>
            <Dropdown className='dropdown-container '>
              <Dropdown.Toggle
                className='text-clr88 btn btn-sm btn-flex fw-semibold font-size-12 bg-white'
                id='fc-toogle'
                title='Sort and Filter'
                data-bs-toggle='dropdown'
                data-bs-placement='left'
                data-bs-dismiss='click'
                data-bs-trigger='hover'
              >
                <KTSVG
                  path={
                    true
                      ? '/media/icons/duotune/general/gen031_selected.svg'
                      : '/media/icons/duotune/general/gen031.svg'
                  }
                  className='svg-icon-6 svg-icon-muted me-1'
                />
                {true ? formatMessage({id: 'Filter*'}) : formatMessage({id: 'Filter'})}
              </Dropdown.Toggle>

              <Dropdown.Menu>
                {filterList.map((item) => {
                  return (
                    <Dropdown.Item href='#/action-1' className='d-flex '>
                      <div>
                        <KTSVG path={item.icon} className='svg-icon-3 mx-2' />
                      </div>
                      <div>
                        <p
                          className='text-muted fw-semibold text-muted d-block fs-7'
                          onClick={() => {
                            handleFilter
                          }}
                        >
                          {item.name}
                        </p>
                      </div>
                    </Dropdown.Item>
                  )
                })}
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div>
            <form
              data-kt-search-element='form'
              className=' align-items-center d-flex position-relative'
              autoComplete='off'
            >
              <KTSVG
                path='/media/icons/duotune/general/gen021.svg'
                className='svg-icon-3 position-absolute ms-3'
              />
              <input
                type='text'
                className='bg-body form-control form-control-flush ps-10 height-36px rounded font-weight-400 text-clrA1'
                name='search'
                placeholder={formatMessage({id: 'Search...'})}
                data-kt-search-element='input'
                onChange={(e) => setSearchLead(e.target.value)}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
export default LeadFilter
