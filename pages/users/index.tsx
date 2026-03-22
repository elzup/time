import Link from 'next/link'
import { GetServerSideProps } from 'next'

import Layout from '../../components/Layout'
import List from '../../components/List'
import { User } from '../../interfaces'
import { sampleUserData } from '../../utils/sample-data'

type Props = {
  items: User[]
}

const UsersPage = ({ items }: Props) => (
  <Layout title="Users List | Next.js + TypeScript Example">
    <h1>Users List</h1>
    <p>
      Example fetching data from inside <code>getServerSideProps()</code>.
    </p>
    <List items={items} />
    <p>
      <Link href="/">Go home</Link>
    </p>
  </Layout>
)

export const getServerSideProps: GetServerSideProps = async () => {
  const items: User[] = sampleUserData
  return { props: { items } }
}

export default UsersPage
