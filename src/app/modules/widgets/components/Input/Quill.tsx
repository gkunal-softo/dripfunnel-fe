import React, {useCallback, useEffect} from 'react'
import {useQuill} from 'react-quilljs'
import 'quill/dist/quill.snow.css'

export const Quill = ({
  setQuillText,
  quillText,
  formik,
  templateData,
  emailData,
}: {
  quillText: string
  setQuillText: any
  formik?: any
  templateData?: any
  emailData?: any
}) => {
  const theme = 'snow'
  const modules = {
    toolbar: [
      [{header: '1'}, {header: '2'}, {font: []}],
      [{size: []}],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{list: 'ordered'}, {list: 'bullet'}, {indent: '-1'}, {indent: '+1'}],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  }

  const placeholder = ''

  const formats = [
    'header',
    'font',
    'size',
    'bold',
    'italic',
    'underline',
    'strike',
    'blockquote',
    'list',
    'bullet',
    'indent',
    'link',
    'image',
    'video',
  ]

  const {quill, quillRef} = useQuill({theme, modules, formats, placeholder})

  const insertCustomText = useCallback(() => {
    const range = quill?.getSelection()
    if(range){
      quill?.insertText(range?.index, 'Custom text')
      quill?.setSelection(range?.index + 1, 0)
    }
  
  }, [quill])

  useEffect(() => {
    if (quill && templateData?.body) {
      quill.root.innerHTML = templateData?.body
    }
    if (quill && emailData?.email?.body) {
      quill.root.innerHTML = emailData?.email?.body
    }
  }, [quill, templateData?.body, emailData?.email?.body])

  useEffect(() => {
    if (quill) {
      quill.on('text-change', () => {
        setQuillText(quill.root.innerHTML)
        formik.setFieldValue('quillText', quill.root.innerHTML)
      })
    }
  }, [quill, insertCustomText, formik, setQuillText, quillText])

  return (
    <div style={{width: '100%', height: 'auto'}}>
      <div ref={quillRef} />
    </div>
  )
}
