import {Html,Head,Main,NextScript} from 'next/document'
export default function Document(props){
 const en=props.__NEXT_DATA__.page!=='/detective'
 return <Html lang={en?'en':'fa'} dir={en?'ltr':'rtl'}><Head/><body><Main/><NextScript/></body></Html>
}
