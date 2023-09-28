import React, {useState} from 'react'

import {useIntl} from 'react-intl'
import {Dropdown, OverlayTrigger, Pagination, Table, Tooltip} from 'react-bootstrap'
import '../styles/leads.scss'
import {KTSVG, toAbsoluteUrl} from '../../../../_metronic/helpers'
import {DeleteConfirmationModal} from '../../widgets/components/DeleteConfirmationModal'
import NoDataPage from '../../widgets/components/NoDataPage'
import {deleteLead, exportLeads} from '../core/_requests'
import {Spinner} from '../../widgets/components/General/Spinner'
import {toast} from 'react-toastify'

const LeadTable = ({
  currentPage,
  setCurrentPage,
  setLeadData,
  leadData,
  getLeadList,
  getLeadsLoader,
  leadsCount,
}: {
  currentPage: number
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  setLeadData: React.Dispatch<React.SetStateAction<any>>
  leadData: any
  getLeadList: () => {}
  getLeadsLoader: boolean
  leadsCount: number
}) => {
  const [totalPages, setTotalPages] = useState<number>(20)
  const [activePage, setActivePage] = useState(1)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [leadDeleteID, setLeadDeleteID] = useState('')
  const [showDeleteModal, setDeleteShowModal] = useState(false)
  const handleClick = (pageNumber: number) => {
    setCurrentPage(pageNumber)
  }
  const renderPaginationItems = () => {
    const items = []

    const visiblePageCount = 5 // Number of visible page numbers

    // Calculate the range of visible pages based on the current page
    let startPage = Math.max(1, currentPage - Math.floor(visiblePageCount / 2))
    let endPage = Math.min(totalPages, startPage + visiblePageCount - 1)

    // Adjust the range if it exceeds the total number of pages
    if (endPage - startPage + 1 < visiblePageCount) {
      startPage = Math.max(1, endPage - visiblePageCount + 1)
    }

    // Add the First and Prev buttons
    items.push(
      <Pagination.First key='first' disabled={currentPage === 1} onClick={() => handleClick(1)} />
    )
    items.push(
      <Pagination.Prev
        key='prev'
        disabled={currentPage === 1}
        onClick={() => handleClick(currentPage - 1)}
      />
    )

    // Add the page numbers and Ellipsis as needed
    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item key={page} active={page === currentPage} onClick={() => handleClick(page)}>
          {page}
        </Pagination.Item>
      )
    }

    if (startPage > 1) {
      items.splice(2, 0, <Pagination.Ellipsis key='ellipsis1' />)
    }
    if (endPage < totalPages) {
      items.splice(items.length, 0, <Pagination.Ellipsis key='ellipsis2' />)
    }

    // Add the Next and Last buttons
    items.push(
      <Pagination.Next
        key='next'
        disabled={currentPage === totalPages}
        onClick={() => handleClick(currentPage + 1)}
      />
    )
    items.push(
      <Pagination.Last
        key='last'
        disabled={currentPage === totalPages}
        onClick={() => handleClick(totalPages)}
      />
    )

    return items
  }

  const onExportInvestorUsers = async () => {
    const {
      data: {data: values, success, errors},
    } = await exportLeads({leadListId:1, campaignId: 1})
    if (success) {
      toast.success(formatMessage({id: 'Downloading Leads '}))
      const url = window.URL.createObjectURL(new Blob([values]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'investorUsers.csv')
      document.body.appendChild(link)
      link.click()
      link.remove()
    } else {
      errors.forEach((error: string) => {
        toast.error(formatMessage({id: error}))
      })
    }
  }

  const handleDeleteLead = async () => {
    try {
      setDeleteLoading(true)
      const {
        data: {success, errors, data},
      } = await deleteLead({leadDeleteID})
      if (success) {
        setDeleteLoading(false)
        getLeadList()
      } else {
        setDeleteLoading(false)
      }
    } catch (err) {
      setDeleteLoading(false)
      console.log(err)
    }
  }

  const {formatMessage} = useIntl()
  return (
    <>
      {' '}
      {!getLeadsLoader ? (
        <div className={`card `}>
          <div className='card-header border-0 pt-5'>
            <h3 className='card-title align-items-start flex-column'>
              <span className='card-label fw-bold fs-3 mb-1'>Leads</span>
              <span className='text-muted mt-1 fw-semibold fs-7'>Total Leads: {leadsCount}</span>
            </h3>
            <div
              className='card-toolbar'
              data-bs-toggle='tooltip'
              data-bs-placement='top'
              data-bs-trigger='hover'
              title='Click to export the leads'
            >
              <a
                href='#'
                className='btn btn-sm btn-light-primary'
                data-bs-toggle='modal'
                data-bs-target='#kt_modal_invite_friends'
              >
                <KTSVG path='/media/icons/duotune/arrows/arr078.svg' className='svg-icon-2' />
                Export Leads
              </a>
            </div>
          </div>

          <div className='card-body py-3'>
            {leadData.length > 0 ? (
              <div className='table-responsive'>
                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                  <thead>
                    <tr className='fw-bold text-muted'>
                      <th className='w-25px'>
                        {/* <div className='form-check form-check-sm form-check-custom form-check-solid'>
                      <input
                        className='form-check-input'
                        type='checkbox'
                        value='1'
                        data-kt-check='true'
                        data-kt-check-target='.widget-9-check'
                      />
                    </div> */}
                      </th>
                      <th className='min-w-150px'>Name</th>
                      <th className='min-w-140px'>Company</th>
                      <th className='min-w-120px'>Email</th>
                      <th className='min-w-100px '>Status</th>
                      <th className='min-w-100px '> Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leadData &&
                      leadData.map((item: any) => {
                        return (
                          <tr>
                            <td>
                              {/* <div className='form-check form-check-sm form-check-custom form-check-solid'>
                          <input
                            className='form-check-input widget-9-check'
                            type='checkbox'
                            value='1'
                          />
                        </div> */}
                            </td>
                            <td>
                              <div className='d-flex align-items-center'>
                                <div className='symbol symbol-45px me-5'>
                                  <img src={toAbsoluteUrl('/media/avatars/300-14.jpg')} alt='' />
                                </div>
                                <div className='d-flex justify-content-start flex-column'>
                                  <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                                    {item.firstName} {item.lastName}
                                  </a>
                                  <span className='text-muted fw-semibold text-muted d-block fs-7'>
                                    {item.location}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <a
                                href='#'
                                className='text-dark fw-bold text-hover-primary d-block fs-6'
                              >
                                {item.currentCompany}
                              </a>
                              <span className='text-muted fw-semibold text-muted d-block fs-7'>
                                {item.currentTitle}
                              </span>
                            </td>
                            <td className=''>
                              <div className='d-flex flex-column w-100 me-2'>
                                <div className='d-flex flex-stack mb-2'>
                                  <span className='text-muted me-2 fs-7 fw-semibold'>
                                    {item.email}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className='d-flex  flex-shrink-0'>
                                <div className='d-flex flex-stack mb-2'>
                                  <span className='text-muted me-2 fs-7 fw-semibold'>
                                    {item.status}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className='dropdown-container'>
                                <Dropdown>
                                  <Dropdown.Toggle className='bi bi-three-dots-vertical p-1 '></Dropdown.Toggle>
                                  <Dropdown.Menu className='m-2'>
                                    <Dropdown.Item
                                      className='text-danger'
                                      onClick={() => {
                                        setDeleteShowModal(true)
                                        setLeadDeleteID(item.leadId)
                                      }}
                                    >
                                      <p className='mb-0'>{formatMessage({id: 'Delete'})}</p>
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                  </tbody>
                </table>
                <div className='d-flex justify-content-end'>
                  <Pagination>{renderPaginationItems()}</Pagination>
                </div>
              </div>
            ) : (
              <NoDataPage />
            )}
          </div>
        </div>
      ) : (
        <Spinner />
      )}
      <DeleteConfirmationModal
        showDeleteModal={showDeleteModal}
        setDeleteShowModal={setDeleteShowModal}
        headingMessage={'Delete lead'}
        description={'Are you sure you want to delete this lead'}
        handleDelete={handleDeleteLead}
        deleteLoading={deleteLoading}
      />
    </>
  )
}

export default LeadTable
