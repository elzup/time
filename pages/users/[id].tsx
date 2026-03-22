import { GetServerSideProps } from 'next'

import { User } from '../../interfaces'
import Layout from '../../components/Layout'
import ListDetail from '../../components/ListDetail'
import { sampleUserData } from '../../utils/sample-data'

type Props = {
  item?: User
  errors?: string
}

const UserDetailPage = ({ item, errors }: Props) => {
  if (errors) {
    return (
      <Layout title={`Error | Next.js + TypeScript Example`}>
        <p>
          <span style={{ color: 'red' }}>Error:</span> {errors}
        </p>
      </Layout>
    )
  }

  return (
    <Layout
      title={`${item ? item.name : 'User Detail'} | Next.js + TypeScript Example`}
    >
      {item && <ListDetail item={item} />}
    </Layout>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  try {
    const id = params?.id
    const item = sampleUserData.find(data => data.id === Number(id))
    if (!item) {
      return { notFound: true }
    }
    return { props: { item } }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return { props: { errors: message } }
  }
}

export default UserDetailPage
