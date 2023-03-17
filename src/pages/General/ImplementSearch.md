# Implement Search package 'digi-b2b/search'

### Getting Started

1. Install package
2. Setup provider
3. Setup related component
4. Search

### Install package

Install search package

```bash
pnpm add @digi-b2b/search qs
```

P/s: You should write a utils function to handle query in NextJs

```bash
export function getAsString(value: string | string[] | undefined): string {
  if (!value) return ''
  if (Array.isArray(value)) {
    return value[0]
  }

  return value
}

```

### Setup provider

Wrap provider in the highest element

```tsx
import { SearchProductProvider } from '@digi-b2b/search'

;<SearchProductProvider domain={'Your search domain'}>
  <App />
</SearchProductProvider>
```

P/s: Now your can use everything are exported from useSearch() hooks

### Setup related component

This component implement for product listing page so you have to implement some related components like: Sizer, Pager,
Facet, Toolbar (contain: number of results, sort, view mode)

1. Sizer and Pager suggested component

```tsx
import React, { ChangeEvent, useEffect, useState } from 'react'
import Pagination from '@mui/lab/Pagination'
import TablePagination from '@mui/material/TablePagination'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'
import { useSearch } from '@digi-b2b/search'
import { getAsString } from '@sf/utils'
import { ProductPaginationStyled } from './styles'

const Pagination = () => {
  const router = useRouter()
  const { meta } = useSearch()
  const { t } = useTranslation()
  const [currentSize, setCurrentSize] = useState(parseInt(getAsString(router.query.size)) || 10)
  const [currentPage, setCurrentPage] = useState(parseInt(getAsString(router.query.page)) || 1)

  useEffect(() => {
    /*
       This useEffect exist to handle some case
       that your current page and current page size change
       cause of another component
     */

    // Get page and page size from query,- reset your state if they change
    const { page = '1', size = '10' } = router.query

    if (parseInt(getAsString(page)) !== currentPage) {
      setCurrentPage(parseInt(getAsString(page)))
    }

    if (parseInt(getAsString(size)) !== currentSize) {
      setCurrentSize(parseInt(getAsString(size)))
    }
  }, [router.query])

  const handleChangeSize = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // You have to change your page to the frist page if your want to change page size
    setCurrentSize(parseInt(e.target.value, 10))
    setCurrentPage(1)

    router.query.page = '1'
    router.query.size = e.target.value
    router.push(router)
  }

  const handleChangePage = (e: ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page)

    router.query.page = page.toString()
    router.push(router)
  }

  return (
    <ProductPaginationStyled // Your styled css component
      direction="row"
      justifyContent="end"
      alignItems="center"
      mt={2}
      py={1}
    >
      <TablePagination // Sizer compoent custom by TablePagination '@mui/material/TablePagination'
        component="div"
        labelRowsPerPage={t('product:pageSize', {
          defaultValue: 'Page Size',
        })}
        count={meta ? meta.totalPage : 5}
        page={currentPage}
        rowsPerPage={currentSize}
        onPageChange={() => {}}
        onRowsPerPageChange={handleChangeSize}
      />
      <Pagination // Pager compoent custom by TablePagination '@mui/lab/Pagination'
        color="primary"
        count={meta ? meta.totalPage : 5}
        page={currentPage}
        onChange={handleChangePage}
      />
    </ProductPaginationStyled>
  )
}

export default Pagination
```

2. Facet suggested component

```tsx
import { Facets, FilterValues, useSearch } from '@digi-b2b/search'
import qs from 'qs'
import { getAsString } from 'utils'

const Facet: React.FC = () => {
  // Get facets from search and current selected facet items from query
  const { facets } = useSearch()
  const [selectedFacets, setSelectedFacets] = useState<FilterValues>((qs.parse(getAsString(router.query.facets)) as FilterValues) || {})

  const handleFacetsChange = (name: string, value: string, isCheck: boolean) => {
    // You can get current selected facet items from your state or from url query but I suggest you get from url for debugging easier
    // When you get them from url query, you can see that your logic generate url query correct or not
    const facets = qs.parse(getAsString(router.query.facets)) as FilterValues
    const facetValues = facets[name] || []

    // Check your facet item is checked or not to check it or remove it from selected items
    isCheck ? facetValues.push(value) : facetValues.splice(facetValues.indexOf(value), 1)

    const newSelectedFacets = {
      ...facets,
      [name]: facetValues,
    }

    setSelectedFacets(newSelectedFacets)
    router.query.facets = qs.stringify(newSelectedFacets)
    router.query.page = '0' // Set your page to the first page before direct to new query url
    router.push(router)
  }

  useEffect(() => {
    /*
       This useEffect exist to correct your facets displayed items
       when your facets change
       cause of another component

       Ex: When your search, you have to clear facets and you only get new seleted items from url query
     */
    const facets = (qs.parse(getAsString(router.query.facets)) as Record<string, string[]>) || {}

    setSelectedFacets(facets)
  }, [router.pathname, router.query])

  return (
    <FacetsStyled>
      {facets.map((facet) =>
        facet.name === 'price' && router.pathname === '/products' ? (
          <Facets key={facet.name} facet={facet} filterValues={selectedFacets[facet.name]} className="sc-Facet mb-2" onChange={handleFacetsChange} />
        ) : null,
      )}
    </FacetsStyled>
  )
}

export default Facet
```

3. Toolbar suggested component

```tsx
import ListIcon from '@mui/icons-material/List'
import { useTranslation } from 'next-i18next'
import { ToolbarStyled } from './styles'
import { ProductViewMode, Sort, useSearch } from '@digi-b2b/search'
import AppsIcon from '@mui/icons-material/Apps'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { getAsString } from '@sf/utils'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToggleButton from '@mui/material/ToggleButton'
import { Box } from '@mui/material'
import Grid from '@mui/material/Grid'

interface Props {
  productViewMode: ProductViewMode
  handleChangeViewMode: (viewMode: ProductViewMode) => void
}

const Toolbar: React.FC<Props> = ({ productViewMode, handleChangeViewMode }) => {
  const router = useRouter()
  const [sortValue, setSortValue] = useState(getAsString(router.query.sort) || '')
  const { sorts } = useSearch()
  const { t } = useTranslation('product')
  const { meta } = useSearch() // meta contain current page, current size, total record, total page

  const handleSort = (sorted: string) => {
    if (sorted) {
      router.query.sort = sorted
      router.push(router)
      setSortValue(sorted)
    }
  }

  useEffect(() => {
    /*
     This useEffect exist to correct your facets displayed items
     when your facets change
     cause of another component
   */

    if (getAsString(router.query.sort)) {
      if (getAsString(router.query.sort) !== sortValue) {
        setSortValue(getAsString(router.query.sort))
      }
    } else {
      if (sorts && sorts.length) {
        setSortValue(sorts[0].code)
      } else {
        setSortValue('-1')
      }
    }
  }, [router.query])

  useEffect(() => {
    // Set your sort to first option if you need
    if (sortValue === '-1' && sorts && sorts.length) {
      setSortValue(sorts[0].code)
    }
  }, [sorts])

  return (
    <ToolbarStyled justifyContent="space-between" alignItems="center" mb={2} py={1} px={2} container>
      <Grid mobile={12} desktop={6} item>
        {getAsString(router.query['q']) && (
          <Box>
            <Typography variant="p1">{t('product:searchFor', { defaultValue: 'Searching for' }) + ` "${getAsString(router.query['q'])}"`}</Typography>
          </Box>
        )}
        <Box>
          <Typography variant="p2" className="toolbar__function-label">
            {`${meta?.totalRecord || 0} ${t('product:resultFound', { defaultValue: 'results found' })}`}
          </Typography>
        </Box>
      </Grid>
      <Grid mobile={12} desktop={6} item>
        <Grid spacing={2} direction="row" justifyContent="end" container>
          <Grid desktop={6} mobile={12} alignItems="center" justifyContent="end" item>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="end">
              <Typography variant="p2" className="toolbar__function-label">
                {t('product:sortBy', { defaultValue: 'Sort By' })}:
              </Typography>
              <Sort sorts={sorts} className="sc-Sort" selectedItem={sortValue} handleSort={handleSort} />
            </Stack>
          </Grid>
          <Grid desktop={3} mobile={12} alignItems="center" justifyContent="end" item>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              justifyContent="end"
              alignContent="center"
              sx={{
                height: '100%',
              }}
            >
              <Typography variant="p2" className="toolbar__function-label">
                {t('product:view', { defaultValue: 'View' })}:
              </Typography>
              <ToggleButtonGroup // View mode component to change view mode between grid and list
                value={productViewMode}
                aria-label="text alignment"
                className="toggle-view-mode"
                exclusive
                onChange={() => handleChangeViewMode(productViewMode === 'grid' ? 'list' : 'grid')}
              >
                <ToggleButton value="grid">
                  <AppsIcon />
                </ToggleButton>
                <ToggleButton value="list">
                  <ListIcon />
                </ToggleButton>
              </ToggleButtonGroup>
            </Stack>
          </Grid>
        </Grid>
      </Grid>
    </ToolbarStyled>
  )
}

export default Toolbar
```

### Implement search for product listing page

Example to implement search for product listing page

```tsx
import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'
import qs from 'qs'
import { getAsString } from 'utils'
import Page from '@sf/components/Page'
import ProductPagination from '@sf/containers/Products/components/ProductPagination'
import Toolbar from '@sf/containers/Products/components/Toolbar'
import Facets from '@sf/containers/Products/components/Facets'

import { ProductWrapper } from '@sf/containers/Products/styles/ProductStyles'
import cookieStorage from '@sf/storage/cookieStorage'
import ProductList from './components'
import { FacetsStyled } from './styles'

type ProductViewMode = 'grid' | 'list'

const Products: React.FC = () => {
  const router = useRouter()
  const { t } = useTranslation(['common'])
  const { products, onSearch, facets } = useSearch()
  const [productViewMode, setProductViewMode] = useState<ProductViewMode>((getAsString(router.query?.viewMode) as ProductViewMode) || 'grid')

  const handleChangeViewMode = (viewMode: 'grid' | 'list') => {
    router.query.viewMode = viewMode
    router.push(router)
    setProductViewMode(viewMode)
  }

  useEffect(() => {
    // Get all query when router query change and pass to onSearch()
    const { facets = '', q = '', sort = '', page = '0', size = '0' } = router.query
    const filterValues = facets ? (qs.parse(getAsString(facets)) as Record<string, string[]>) : {}

    onSearch &&
      onSearch(
        {
          currentPage: parseInt(getAsString(page)) - 1,
          pageSize: parseInt(getAsString(size)),
          keyword: getAsString(q),
          sorted: getAsString(sort),
          filterValues,
          getToken: cookieStorage.getByKey('token')?.accessToken || '', // Get token function in case BE require
        },
        '',
      )
  }, [router.query])

  return (
    <ProductWrapper>
      {' '}
      // Your custom css component
      <Page.Container>
        {' '}
        // Your custom css component
        <Toolbar // Your toolbar
          productViewMode={productViewMode} // Pass current viewMode to toolbar
          handleChangeViewMode={handleChangeViewMode} // Pass current handleChangeViewMode to toolbar
        />
        <Grid spacing={2} container>
          <Grid mobile={12} tablet={12} tabletLandscape={3} desktop={3} item>
            <Facets /> // Your current facets component
          </Grid>
          <Grid mobile={12} tablet={12} tabletLandscape={9} desktop={9} item>
            {products?.length ? ( // Display your product listing component when search returns result
              <ProductList
                products={products}
                viewMode={productViewMode}
                grid={{
                  mobile: 12,
                  tablet: 6,
                  desktop: 4,
                }}
              />
            ) : (
              // Display no result information
              <Box
                sx={{
                  min: '100vh',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '70vh',
                }}
              >
                <Typography variant="h3">{t('common:noProductResult', { defaultValue: "Sorry, we couldn't find any results" })}</Typography>
              </Box>
            )}
            {<ProductPagination /> /* Your pager and sizer component */}
          </Grid>
        </Grid>
      </Page.Container>
    </ProductWrapper>
  )
}

export default Products
```

Example result search packages return:

```
{
    "data": [
        {
            "code": "1100021",
            "display": true,
            "available": 288,
            "description": "Food and other decay-causing materials can cause bad breath. Rite Aid Floss helps clear away debris and reduces plaque build up from between your teeth and gums. The waxed floss leaves your gums feeling healthier, your teeth cleaner and your breath fresher One roll equals 54.7 yards of dental tape.\n Cleans more tooth surface with each stroke (Compared to standard monofilament flosses). Unique fiber will not break or entangle during use.\n Patented floss material is made of strong microfilaments that fan out to create a broader cleaning surface. Gently stimulates gums while effectively removing plaque between teeth and below the gum line. Slips easily between tight teeth. Will not break or shred during use. Helps prevent gingivitis; The ADA Council on Scientific Affairs Acceptance of Rite Aid's dental floss is based on its finding that the product is effective for removing plaque between teeth and helping to prevent and reduce gingivitis, when used as directed. Made in the Netherlands.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--6fnXUv5a--/plravmeg5wcogtjvn8jy.jpg"
            },
            "uom": "50 meters",
            "availableForSell": true,
            "price": 2,
            "name": "Premium Waxed Dental Floss",
            "inStock": true,
            "id": 3801,
            "categories": [
                {
                    "code": "28",
                    "name": "Floss"
                },
                {
                    "code": "25",
                    "name": "Dental Care"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        },
        {
            "code": "1100052",
            "display": true,
            "available": 144,
            "description": "GUM Soft-Picks are innovative, comfortable, and easy-to-use between-teeth cleaners for the on-the-go removal of dental plaque and food particles from between the teeth.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--ugpZBTem--/ulkovaylidpx6vjxolkg.jpg"
            },
            "uom": "50 count",
            "availableForSell": true,
            "price": 4,
            "name": "GUM Soft-Picks Dental Picks",
            "inStock": true,
            "id": 4334,
            "categories": [
                {
                    "code": "28",
                    "name": "Floss"
                },
                {
                    "code": "25",
                    "name": "Dental Care"
                }
            ],
            "brand": {
                "code": "GUM",
                "name": "GUM"
            },
            "basePrice": 10
        },
        {
            "code": "1040042",
            "display": true,
            "available": 144,
            "description": "When your lips are dry, it can cause you discomfort. Heal your dry, chapped lips with Blistex Medicated Lip Ointment. The medicated formula heals cold cores and relieves dry, cracked lips by softening and hydrating cells. After using this gentle emollient-based ointment, you will notice that your lips feel softer, smoother and moisturized.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--3cwU0DF8--/at7nnefwjsus5ihaxcux.jpg"
            },
            "uom": "0.21 oz",
            "availableForSell": true,
            "price": 3.25,
            "name": "Blistex Medicated Lip Ointment",
            "inStock": true,
            "id": 4357,
            "categories": [
                {
                    "code": "17",
                    "name": "Lip Balm"
                },
                {
                    "code": "15",
                    "name": "Cold Sore & Lip Products"
                }
            ],
            "brand": {
                "code": "Blistex",
                "name": "Blistex"
            },
            "basePrice": 10
        },
        {
            "code": "1100016",
            "display": true,
            "available": 144,
            "description": "Oral care. Gum stimulator and pick. Material slides smoothly between teeth. Easy to use. Shred-resistant floss. Raised grips for better control. Lightly waxed material is designed to slide easily between teeth without shredding! Use daily to help reduce plaque buildup and the risk of gingivitis. Made in China.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--0VgeAtVo--/cvdsbl6e9supyhcujbkg.jpg"
            },
            "uom": "90 count",
            "availableForSell": true,
            "price": 2.5,
            "name": "Flossups Floss Picks, Mint",
            "inStock": true,
            "id": 4370,
            "categories": [
                {
                    "code": "28",
                    "name": "Floss"
                },
                {
                    "code": "25",
                    "name": "Dental Care"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        },
        {
            "code": "1120064",
            "display": true,
            "available": 144,
            "description": "Easily conceal small cuts and wounds without the hassles of sticky fabric bandages with Rite Aid Liquid Bandage. The clear-drying formula acts as a thin layer of skin to help heal and repair damaged skin. Simply apply a thin coat over the wounded area and let application dry completely for rapid results. Contains over 50 applications.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--0FVjUG9G--/kfjgwrsmvsbta5eoy96g.jpg"
            },
            "uom": "0.3 fl oz",
            "availableForSell": true,
            "price": 3.5,
            "name": "Liquid Bandage",
            "inStock": true,
            "id": 4400,
            "categories": [
                {
                    "code": "122",
                    "name": "Bandages"
                },
                {
                    "code": "63",
                    "name": "First Aid"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        },
        {
            "code": "1100051",
            "display": true,
            "available": 144,
            "description": "GUM Proxabrush Go-Betweens cleaners have been clinically designed by dental professionals to remove dental plaque from areas between the teeth most commonly missed by tooth brushing alone.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--WKzmdYly--/hyursmbdkick6mxqnjzw.jpg"
            },
            "uom": "10 count",
            "availableForSell": true,
            "price": 6.5,
            "name": "GUM Proxabrush Go-Betweens Cleaners",
            "inStock": true,
            "id": 4803,
            "categories": [
                {
                    "code": "28",
                    "name": "Floss"
                },
                {
                    "code": "25",
                    "name": "Dental Care"
                }
            ],
            "brand": {
                "code": "GUM",
                "name": "GUM"
            },
            "basePrice": 10
        },
        {
            "code": "1120001",
            "display": true,
            "available": 144,
            "description": "Soothing cream. 1. Polymyxin B sulfate. 2. Neomycin plus pramoxine. Plus! Pain relieving pramoxine HCl. Compare to the active ingredients in Neosporin (This product is not affiliated with, manufactured by, or produced by the makers of Neosporin).",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--I6Sa6TLT--/kfmwym1evreu5s6txmqj.jpg"
            },
            "uom": "0.5 oz",
            "availableForSell": true,
            "price": 4,
            "name": "Antibiotic & Pain Relief Cream, Maximum Strength",
            "inStock": true,
            "id": 4859,
            "categories": [
                {
                    "code": "127",
                    "name": "Ointments & Topicals"
                },
                {
                    "code": "63",
                    "name": "First Aid"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        },
        {
            "code": "1090003",
            "display": true,
            "available": 144,
            "description": "Three cushions made from soft foam protect the feet. The salicylic acid helps to safely remove corns and calluses.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--SU5zt5Qz--/xonmmbmobixwxt1m7vye.jpg"
            },
            "uom": "1 kit",
            "availableForSell": true,
            "price": 5.5,
            "name": "Liquid Corn & Callus Remover Kit",
            "inStock": true,
            "id": 4899,
            "categories": [
                {
                    "code": "119",
                    "name": "Corn, Callous, & Bunion"
                },
                {
                    "code": "64",
                    "name": "Foot Care"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        },
        {
            "code": "1120022",
            "display": true,
            "available": 144,
            "description": "Rite Aid Hydrocortisone Cream provides fast-acting, temporary relief of dry, itchy skin. Deeply penetrating within the skin to alleviate itching, redness and irritation, the maximum-strength treatment is specially-designed to prevent pain and irritation from poison ivy, rashes, eczema, insect bites and psoriasis. Enriched with natural ingredients, Rite Aid Hydrocortisone Cream is formulated with soothing aloe vera and vitamins A and E.",
            "type": "SIMPLE_PRODUCT",
            "mainImage": {
                "format": "ORIGIN",
                "url": "https://images.salsify.com/image/upload/s--K_XsJ7_c--/gxestrqq4ywmyxcmblhk.jpg"
            },
            "uom": "1 oz",
            "availableForSell": true,
            "price": 3.5,
            "name": "Hydrocortisone 1% Plus Anti-Itch Cream, Maximum Strength",
            "inStock": true,
            "id": 5206,
            "categories": [
                {
                    "code": "127",
                    "name": "Ointments & Topicals"
                },
                {
                    "code": "63",
                    "name": "First Aid"
                }
            ],
            "brand": {
                "code": "Rite Aid",
                "name": "Rite Aid"
            },
            "basePrice": 10
        }
    ],
    "timestamp": "2023-03-17T04:33:25.001Z",
    "page": {
        "_totalElements": 527,
        "_currentPage": 0,
        "_pageSize": 9,
        "_totalPages": 59
    },
    "facets": [
        {
            "name": "categories.code",
            "displayName": "Category",
            "values": [
                {
                    "label": "Dental Care",
                    "text": "25",
                    "docCount": 81
                },
                {
                    "label": "First Aid",
                    "text": "63",
                    "docCount": 74
                },
                {
                    "label": "Pain Care",
                    "text": "68",
                    "docCount": 61
                },
                {
                    "label": "Vitamins, Minerals, & Supplements",
                    "text": "73",
                    "docCount": 56
                },
                {
                    "label": "Digestive Relief",
                    "text": "41",
                    "docCount": 48
                },
                {
                    "label": "Allergy & Sinus",
                    "text": "11",
                    "docCount": 32
                },
                {
                    "label": "Cough, Cold & Flu",
                    "text": "22",
                    "docCount": 25
                },
                {
                    "label": "Eye Care",
                    "text": "54",
                    "docCount": 23
                },
                {
                    "label": "Topical Analgesics",
                    "text": "106",
                    "docCount": 21
                },
                {
                    "label": "Ointments & Topicals",
                    "text": "127",
                    "docCount": 21
                },
                {
                    "label": "Toothpaste",
                    "text": "32",
                    "docCount": 20
                },
                {
                    "label": "Allergy",
                    "text": "12",
                    "docCount": 18
                },
                {
                    "label": "Foot Care",
                    "text": "64",
                    "docCount": 18
                },
                {
                    "label": "Multi-Vitamin",
                    "text": "84",
                    "docCount": 18
                },
                {
                    "label": "Acetaminophen",
                    "text": "101",
                    "docCount": 17
                },
                {
                    "label": "Incontinence Supplies",
                    "text": "67",
                    "docCount": 16
                },
                {
                    "label": "Bandages",
                    "text": "122",
                    "docCount": 15
                },
                {
                    "label": "Cough Drops",
                    "text": "18",
                    "docCount": 13
                },
                {
                    "label": "Cough & Cold",
                    "text": "24",
                    "docCount": 13
                },
                {
                    "label": "Denture",
                    "text": "26",
                    "docCount": 13
                },
                {
                    "label": "Diabetic Care",
                    "text": "33",
                    "docCount": 13
                },
                {
                    "label": "Antacids & Acid Reducers",
                    "text": "42",
                    "docCount": 13
                },
                {
                    "label": "Cold & Flu",
                    "text": "23",
                    "docCount": 12
                },
                {
                    "label": "Toothbrush",
                    "text": "31",
                    "docCount": 12
                },
                {
                    "label": "Gut Health",
                    "text": "46",
                    "docCount": 12
                },
                {
                    "label": "Skin Care",
                    "text": "70",
                    "docCount": 12
                },
                {
                    "label": "Vitamin C",
                    "text": "114",
                    "docCount": 11
                },
                {
                    "label": "Antifungal & Athlete's Foot",
                    "text": "118",
                    "docCount": 11
                },
                {
                    "label": "Nasal Spray",
                    "text": "13",
                    "docCount": 11
                },
                {
                    "label": "Floss",
                    "text": "28",
                    "docCount": 11
                },
                {
                    "label": "Immunity",
                    "text": "66",
                    "docCount": 11
                },
                {
                    "label": "Laxatives",
                    "text": "48",
                    "docCount": 10
                },
                {
                    "label": "Pads",
                    "text": "109",
                    "docCount": 9
                },
                {
                    "label": "Cleansers",
                    "text": "123",
                    "docCount": 9
                },
                {
                    "label": "Tape & Wraps",
                    "text": "129",
                    "docCount": 9
                },
                {
                    "label": "Dry Mouth",
                    "text": "27",
                    "docCount": 9
                },
                {
                    "label": "Pain Relief",
                    "text": "30",
                    "docCount": 9
                },
                {
                    "label": "Hand & Body Lotion",
                    "text": "95",
                    "docCount": 9
                },
                {
                    "label": "Aspirin",
                    "text": "102",
                    "docCount": 8
                },
                {
                    "label": "Dressings & Gauze",
                    "text": "124",
                    "docCount": 8
                },
                {
                    "label": "Ear Care",
                    "text": "49",
                    "docCount": 8
                },
                {
                    "label": "Vitamin B",
                    "text": "86",
                    "docCount": 8
                },
                {
                    "label": "Mouthwash",
                    "text": "29",
                    "docCount": 7
                },
                {
                    "label": "Respiratory Relief",
                    "text": "69",
                    "docCount": 7
                },
                {
                    "label": "Sun Care",
                    "text": "72",
                    "docCount": 7
                },
                {
                    "label": "Ibuprofen",
                    "text": "103",
                    "docCount": 6
                },
                {
                    "label": "Cold Sore & Lip Products",
                    "text": "15",
                    "docCount": 6
                },
                {
                    "label": "Socks",
                    "text": "36",
                    "docCount": 6
                },
                {
                    "label": "Dry Eye",
                    "text": "57",
                    "docCount": 6
                },
                {
                    "label": "Red Eye",
                    "text": "61",
                    "docCount": 6
                },
                {
                    "label": "Sleep Aids",
                    "text": "71",
                    "docCount": 6
                },
                {
                    "label": "Calcium",
                    "text": "76",
                    "docCount": 6
                },
                {
                    "label": "Vitamin D",
                    "text": "87",
                    "docCount": 6
                },
                {
                    "label": "Corn, Callous, & Bunion",
                    "text": "119",
                    "docCount": 5
                },
                {
                    "label": "PPE",
                    "text": "128",
                    "docCount": 5
                },
                {
                    "label": "Medicated",
                    "text": "20",
                    "docCount": 5
                },
                {
                    "label": "Diagnostic Equipment",
                    "text": "37",
                    "docCount": 5
                },
                {
                    "label": "Eye Care Child",
                    "text": "55",
                    "docCount": 5
                },
                {
                    "label": "Hemorrhoid Relief",
                    "text": "65",
                    "docCount": 5
                },
                {
                    "label": "Sunscreen",
                    "text": "90",
                    "docCount": 5
                },
                {
                    "label": "Miscellaneous Remedies",
                    "text": "104",
                    "docCount": 4
                },
                {
                    "label": "Underwear",
                    "text": "112",
                    "docCount": 4
                },
                {
                    "label": "Hot & Cold",
                    "text": "126",
                    "docCount": 4
                },
                {
                    "label": "Lip Balm",
                    "text": "17",
                    "docCount": 4
                },
                {
                    "label": "Great Tasting",
                    "text": "19",
                    "docCount": 4
                },
                {
                    "label": "Natural",
                    "text": "21",
                    "docCount": 4
                },
                {
                    "label": "Lotion",
                    "text": "35",
                    "docCount": 4
                },
                {
                    "label": "Anti-Diarrheal",
                    "text": "43",
                    "docCount": 4
                },
                {
                    "label": "Anti-Gas",
                    "text": "44",
                    "docCount": 4
                },
                {
                    "label": "Ear Wax Removal",
                    "text": "51",
                    "docCount": 4
                },
                {
                    "label": "Melatonin",
                    "text": "92",
                    "docCount": 4
                },
                {
                    "label": "PM Pain Relief",
                    "text": "105",
                    "docCount": 3
                },
                {
                    "label": "First Aid Kits",
                    "text": "125",
                    "docCount": 3
                },
                {
                    "label": "Sinus",
                    "text": "14",
                    "docCount": 3
                },
                {
                    "label": "Glucose Supplements",
                    "text": "34",
                    "docCount": 3
                },
                {
                    "label": "Anti-Nausea",
                    "text": "45",
                    "docCount": 3
                },
                {
                    "label": "Brain Health",
                    "text": "75",
                    "docCount": 3
                },
                {
                    "label": "Iron",
                    "text": "82",
                    "docCount": 3
                },
                {
                    "label": "Inhalants",
                    "text": "99",
                    "docCount": 3
                },
                {
                    "label": "Nasal Strips",
                    "text": "100",
                    "docCount": 2
                },
                {
                    "label": "UTI",
                    "text": "107",
                    "docCount": 2
                },
                {
                    "label": "Ointments & Cream",
                    "text": "115",
                    "docCount": 2
                },
                {
                    "label": "Wipes & Pads",
                    "text": "117",
                    "docCount": 2
                },
                {
                    "label": "Cold Sore",
                    "text": "16",
                    "docCount": 2
                },
                {
                    "label": "Blood Pressure Kit",
                    "text": "38",
                    "docCount": 2
                },
                {
                    "label": "Thermometer",
                    "text": "40",
                    "docCount": 2
                },
                {
                    "label": "Lactose Intolerance",
                    "text": "47",
                    "docCount": 2
                },
                {
                    "label": "Cotton Swabs",
                    "text": "50",
                    "docCount": 2
                },
                {
                    "label": "Multi-Vitamin",
                    "text": "59",
                    "docCount": 2
                },
                {
                    "label": "Glucosamine",
                    "text": "79",
                    "docCount": 2
                },
                {
                    "label": "Hydration",
                    "text": "81",
                    "docCount": 2
                },
                {
                    "label": "Magnesium",
                    "text": "83",
                    "docCount": 2
                },
                {
                    "label": "After Sun",
                    "text": "89",
                    "docCount": 2
                },
                {
                    "label": "Diphenhydramine",
                    "text": "91",
                    "docCount": 2
                },
                {
                    "label": "Guards",
                    "text": "108",
                    "docCount": 1
                },
                {
                    "label": "Underpads",
                    "text": "110",
                    "docCount": 1
                },
                {
                    "label": "Wipes",
                    "text": "113",
                    "docCount": 1
                },
                {
                    "label": "Suppositories",
                    "text": "116",
                    "docCount": 1
                },
                {
                    "label": "Lotion",
                    "text": "120",
                    "docCount": 1
                },
                {
                    "label": "Odor & Wetness",
                    "text": "121",
                    "docCount": 1
                },
                {
                    "label": "Pulse Oximeter",
                    "text": "39",
                    "docCount": 1
                },
                {
                    "label": "Earache Relief",
                    "text": "52",
                    "docCount": 1
                },
                {
                    "label": "Multi-Vitamin",
                    "text": "53",
                    "docCount": 1
                },
                {
                    "label": "Corneal Edema",
                    "text": "56",
                    "docCount": 1
                },
                {
                    "label": "Eye Wash",
                    "text": "58",
                    "docCount": 1
                },
                {
                    "label": "Pain Relief",
                    "text": "60",
                    "docCount": 1
                },
                {
                    "label": "Rewetting",
                    "text": "62",
                    "docCount": 1
                },
                {
                    "label": "Biotin",
                    "text": "74",
                    "docCount": 1
                },
                {
                    "label": "Collagen Peptides",
                    "text": "77",
                    "docCount": 1
                },
                {
                    "label": "CoQ-10",
                    "text": "78",
                    "docCount": 1
                },
                {
                    "label": "Herbal",
                    "text": "80",
                    "docCount": 1
                },
                {
                    "label": "Omega-3",
                    "text": "85",
                    "docCount": 1
                },
                {
                    "label": "Vitamin E",
                    "text": "88",
                    "docCount": 1
                },
                {
                    "label": "Baby Powder",
                    "text": "93",
                    "docCount": 1
                },
                {
                    "label": "Eczema Relief",
                    "text": "94",
                    "docCount": 1
                },
                {
                    "label": "Treatments",
                    "text": "96",
                    "docCount": 1
                },
                {
                    "label": "Chest Rub",
                    "text": "97",
                    "docCount": 1
                },
                {
                    "label": "Humidifiers",
                    "text": "98",
                    "docCount": 1
                }
            ]
        },
        {
            "name": "brand.code",
            "displayName": "Brand",
            "values": [
                {
                    "label": "Rite Aid",
                    "text": "Rite Aid",
                    "docCount": 200
                },
                {
                    "label": "Nature Made",
                    "text": "Nature Made",
                    "docCount": 12
                },
                {
                    "label": "Band-Aid",
                    "text": "Band-Aid",
                    "docCount": 10
                },
                {
                    "label": "Tylenol",
                    "text": "Tylenol",
                    "docCount": 10
                },
                {
                    "label": "Daylogic",
                    "text": "Daylogic",
                    "docCount": 7
                },
                {
                    "label": "GNC",
                    "text": "GNC",
                    "docCount": 6
                },
                {
                    "label": "Halls",
                    "text": "Halls",
                    "docCount": 6
                },
                {
                    "label": "Vicks",
                    "text": "Vicks",
                    "docCount": 6
                },
                {
                    "label": "Vitafusion",
                    "text": "Vitafusion",
                    "docCount": 6
                },
                {
                    "label": "Aspercreme",
                    "text": "Aspercreme",
                    "docCount": 5
                },
                {
                    "label": "Benadryl",
                    "text": "Benadryl",
                    "docCount": 5
                },
                {
                    "label": "Crest",
                    "text": "Crest",
                    "docCount": 5
                },
                {
                    "label": "Colgate",
                    "text": "Colgate",
                    "docCount": 4
                },
                {
                    "label": "Gold Bond",
                    "text": "Gold Bond",
                    "docCount": 4
                },
                {
                    "label": "Listerine",
                    "text": "Listerine",
                    "docCount": 4
                },
                {
                    "label": "Ricola",
                    "text": "Ricola",
                    "docCount": 4
                },
                {
                    "label": "Sensodyne",
                    "text": "Sensodyne",
                    "docCount": 4
                },
                {
                    "label": "Act",
                    "text": "Act",
                    "docCount": 3
                },
                {
                    "label": "Advil",
                    "text": "Advil",
                    "docCount": 3
                },
                {
                    "label": "Aquaphor",
                    "text": "Aquaphor",
                    "docCount": 3
                },
                {
                    "label": "Bausch & Lomb",
                    "text": "Bausch & Lomb",
                    "docCount": 3
                },
                {
                    "label": "Biotene",
                    "text": "Biotene",
                    "docCount": 3
                },
                {
                    "label": "Clear Eyes",
                    "text": "Clear Eyes",
                    "docCount": 3
                },
                {
                    "label": "Coricidin",
                    "text": "Coricidin",
                    "docCount": 3
                },
                {
                    "label": "Dentemp",
                    "text": "Dentemp",
                    "docCount": 3
                },
                {
                    "label": "Emergen-C",
                    "text": "Emergen-C",
                    "docCount": 3
                },
                {
                    "label": "Fixodent",
                    "text": "Fixodent",
                    "docCount": 3
                },
                {
                    "label": "GUM",
                    "text": "GUM",
                    "docCount": 3
                },
                {
                    "label": "Gas X",
                    "text": "Gas X",
                    "docCount": 3
                },
                {
                    "label": "Hylands",
                    "text": "Hylands",
                    "docCount": 3
                },
                {
                    "label": "Icy Hot",
                    "text": "Icy Hot",
                    "docCount": 3
                },
                {
                    "label": "Ludens",
                    "text": "Ludens",
                    "docCount": 3
                },
                {
                    "label": "Neilmed",
                    "text": "Neilmed",
                    "docCount": 3
                },
                {
                    "label": "OLLY",
                    "text": "OLLY",
                    "docCount": 3
                },
                {
                    "label": "Oral B",
                    "text": "Oral B",
                    "docCount": 3
                },
                {
                    "label": "Preparation H",
                    "text": "Preparation H",
                    "docCount": 3
                },
                {
                    "label": "Vaseline",
                    "text": "Vaseline",
                    "docCount": 3
                },
                {
                    "label": "Zicam",
                    "text": "Zicam",
                    "docCount": 3
                },
                {
                    "label": "Ace",
                    "text": "Ace",
                    "docCount": 2
                },
                {
                    "label": "Airborne",
                    "text": "Airborne",
                    "docCount": 2
                },
                {
                    "label": "Alcon",
                    "text": "Alcon",
                    "docCount": 2
                },
                {
                    "label": "Always",
                    "text": "Always",
                    "docCount": 2
                },
                {
                    "label": "Arm & Hammer",
                    "text": "Arm & Hammer",
                    "docCount": 2
                },
                {
                    "label": "Aveeno",
                    "text": "Aveeno",
                    "docCount": 2
                },
                {
                    "label": "Azo",
                    "text": "Azo",
                    "docCount": 2
                },
                {
                    "label": "Bayer",
                    "text": "Bayer",
                    "docCount": 2
                },
                {
                    "label": "Biofreeze",
                    "text": "Biofreeze",
                    "docCount": 2
                },
                {
                    "label": "Blistex",
                    "text": "Blistex",
                    "docCount": 2
                },
                {
                    "label": "Centrum",
                    "text": "Centrum",
                    "docCount": 2
                },
                {
                    "label": "Citracal",
                    "text": "Citracal",
                    "docCount": 2
                },
                {
                    "label": "Cortizone 10",
                    "text": "Cortizone 10",
                    "docCount": 2
                },
                {
                    "label": "Diabetic Tussin",
                    "text": "Diabetic Tussin",
                    "docCount": 2
                },
                {
                    "label": "Dulcolax",
                    "text": "Dulcolax",
                    "docCount": 2
                },
                {
                    "label": "Excedrin",
                    "text": "Excedrin",
                    "docCount": 2
                },
                {
                    "label": "Flonase",
                    "text": "Flonase",
                    "docCount": 2
                },
                {
                    "label": "Goli",
                    "text": "Goli",
                    "docCount": 2
                },
                {
                    "label": "Johnson & Johnson",
                    "text": "Johnson & Johnson",
                    "docCount": 2
                },
                {
                    "label": "Liquid I.V.",
                    "text": "Liquid I.V.",
                    "docCount": 2
                },
                {
                    "label": "Metamucil",
                    "text": "Metamucil",
                    "docCount": 2
                },
                {
                    "label": "Mucinex",
                    "text": "Mucinex",
                    "docCount": 2
                },
                {
                    "label": "Nature's Bounty",
                    "text": "Nature's Bounty",
                    "docCount": 2
                },
                {
                    "label": "Nature's Truth",
                    "text": "Nature's Truth",
                    "docCount": 2
                },
                {
                    "label": "One A Day",
                    "text": "One A Day",
                    "docCount": 2
                },
                {
                    "label": "Parodontax",
                    "text": "Parodontax",
                    "docCount": 2
                },
                {
                    "label": "Pepto Bismol",
                    "text": "Pepto Bismol",
                    "docCount": 2
                },
                {
                    "label": "Polident",
                    "text": "Polident",
                    "docCount": 2
                },
                {
                    "label": "Poligrip",
                    "text": "Poligrip",
                    "docCount": 2
                },
                {
                    "label": "Refresh",
                    "text": "Refresh",
                    "docCount": 2
                },
                {
                    "label": "RenewLife",
                    "text": "RenewLife",
                    "docCount": 2
                },
                {
                    "label": "Salonpas",
                    "text": "Salonpas",
                    "docCount": 2
                },
                {
                    "label": "Theraflu",
                    "text": "Theraflu",
                    "docCount": 2
                },
                {
                    "label": "Tums",
                    "text": "Tums",
                    "docCount": 2
                },
                {
                    "label": "Visine",
                    "text": "Visine",
                    "docCount": 2
                },
                {
                    "label": "Abreva",
                    "text": "Abreva",
                    "docCount": 1
                },
                {
                    "label": "Align",
                    "text": "Align",
                    "docCount": 1
                },
                {
                    "label": "Allegra",
                    "text": "Allegra",
                    "docCount": 1
                },
                {
                    "label": "Amlactin",
                    "text": "Amlactin",
                    "docCount": 1
                },
                {
                    "label": "Anbesol",
                    "text": "Anbesol",
                    "docCount": 1
                },
                {
                    "label": "Applied Nutrition",
                    "text": "Applied Nutrition",
                    "docCount": 1
                },
                {
                    "label": "Aquafresh",
                    "text": "Aquafresh",
                    "docCount": 1
                },
                {
                    "label": "BASE4",
                    "text": "BASE4",
                    "docCount": 1
                },
                {
                    "label": "Bag Balm",
                    "text": "Bag Balm",
                    "docCount": 1
                },
                {
                    "label": "Banana Boat",
                    "text": "Banana Boat",
                    "docCount": 1
                },
                {
                    "label": "Beano",
                    "text": "Beano",
                    "docCount": 1
                },
                {
                    "label": "Bengay",
                    "text": "Bengay",
                    "docCount": 1
                },
                {
                    "label": "Big Win",
                    "text": "Big Win",
                    "docCount": 1
                },
                {
                    "label": "Blink Contacts",
                    "text": "Blink Contacts",
                    "docCount": 1
                },
                {
                    "label": "Boiron",
                    "text": "Boiron",
                    "docCount": 1
                },
                {
                    "label": "Bonine",
                    "text": "Bonine",
                    "docCount": 1
                },
                {
                    "label": "Breathe Right",
                    "text": "Breathe Right",
                    "docCount": 1
                },
                {
                    "label": "Caltrate",
                    "text": "Caltrate",
                    "docCount": 1
                },
                {
                    "label": "Carex",
                    "text": "Carex",
                    "docCount": 1
                },
                {
                    "label": "Carmex",
                    "text": "Carmex",
                    "docCount": 1
                },
                {
                    "label": "Cera Ve",
                    "text": "Cera Ve",
                    "docCount": 1
                },
                {
                    "label": "Cetaphil",
                    "text": "Cetaphil",
                    "docCount": 1
                },
                {
                    "label": "Colace",
                    "text": "Colace",
                    "docCount": 1
                },
                {
                    "label": "Cottonelle",
                    "text": "Cottonelle",
                    "docCount": 1
                },
                {
                    "label": "Culturelle",
                    "text": "Culturelle",
                    "docCount": 1
                },
                {
                    "label": "Cura Heat",
                    "text": "Cura Heat",
                    "docCount": 1
                },
                {
                    "label": "Debrox",
                    "text": "Debrox",
                    "docCount": 1
                },
                {
                    "label": "Delsym",
                    "text": "Delsym",
                    "docCount": 1
                },
                {
                    "label": "Dentek",
                    "text": "Dentek",
                    "docCount": 1
                },
                {
                    "label": "Dr. Scholl's",
                    "text": "Dr. Scholl's",
                    "docCount": 1
                },
                {
                    "label": "Dramamine",
                    "text": "Dramamine",
                    "docCount": 1
                },
                {
                    "label": "Emetrol",
                    "text": "Emetrol",
                    "docCount": 1
                },
                {
                    "label": "Eucerin",
                    "text": "Eucerin",
                    "docCount": 1
                },
                {
                    "label": "Feosol",
                    "text": "Feosol",
                    "docCount": 1
                },
                {
                    "label": "Fleet",
                    "text": "Fleet",
                    "docCount": 1
                },
                {
                    "label": "Fungi Nail",
                    "text": "Fungi Nail",
                    "docCount": 1
                },
                {
                    "label": "Fungicure",
                    "text": "Fungicure",
                    "docCount": 1
                },
                {
                    "label": "Garden of Life",
                    "text": "Garden of Life",
                    "docCount": 1
                },
                {
                    "label": "Geritol",
                    "text": "Geritol",
                    "docCount": 1
                },
                {
                    "label": "IBgard",
                    "text": "IBgard",
                    "docCount": 1
                },
                {
                    "label": "Imodium",
                    "text": "Imodium",
                    "docCount": 1
                },
                {
                    "label": "Kanka",
                    "text": "Kanka",
                    "docCount": 1
                },
                {
                    "label": "Kerasal",
                    "text": "Kerasal",
                    "docCount": 1
                },
                {
                    "label": "Lactaid",
                    "text": "Lactaid",
                    "docCount": 1
                },
                {
                    "label": "Lamisil",
                    "text": "Lamisil",
                    "docCount": 1
                },
                {
                    "label": "Lipo Flavonoid",
                    "text": "Lipo Flavonoid",
                    "docCount": 1
                },
                {
                    "label": "Lotrimin",
                    "text": "Lotrimin",
                    "docCount": 1
                },
                {
                    "label": "Magnilife",
                    "text": "Magnilife",
                    "docCount": 1
                },
                {
                    "label": "Miralax",
                    "text": "Miralax",
                    "docCount": 1
                },
                {
                    "label": "Mylanta",
                    "text": "Mylanta",
                    "docCount": 1
                },
                {
                    "label": "NEURIVA",
                    "text": "NEURIVA",
                    "docCount": 1
                },
                {
                    "label": "Nasacort",
                    "text": "Nasacort",
                    "docCount": 1
                },
                {
                    "label": "Natrol",
                    "text": "Natrol",
                    "docCount": 1
                },
                {
                    "label": "Nature's Way",
                    "text": "Nature's Way",
                    "docCount": 1
                },
                {
                    "label": "Neosporin",
                    "text": "Neosporin",
                    "docCount": 1
                },
                {
                    "label": "Neutrogena",
                    "text": "Neutrogena",
                    "docCount": 1
                },
                {
                    "label": "New Vitality",
                    "text": "New Vitality",
                    "docCount": 1
                },
                {
                    "label": "Nexcare",
                    "text": "Nexcare",
                    "docCount": 1
                },
                {
                    "label": "O'Keeffe's",
                    "text": "O'Keeffe's",
                    "docCount": 1
                },
                {
                    "label": "Omron",
                    "text": "Omron",
                    "docCount": 1
                },
                {
                    "label": "OraCoat",
                    "text": "OraCoat",
                    "docCount": 1
                },
                {
                    "label": "Orajel",
                    "text": "Orajel",
                    "docCount": 1
                },
                {
                    "label": "Panoxyl",
                    "text": "Panoxyl",
                    "docCount": 1
                },
                {
                    "label": "Pepcid",
                    "text": "Pepcid",
                    "docCount": 1
                },
                {
                    "label": "Philips",
                    "text": "Philips",
                    "docCount": 1
                },
                {
                    "label": "Plackers",
                    "text": "Plackers",
                    "docCount": 1
                },
                {
                    "label": "Prevagen",
                    "text": "Prevagen",
                    "docCount": 1
                },
                {
                    "label": "Primatene",
                    "text": "Primatene",
                    "docCount": 1
                },
                {
                    "label": "ProClearz",
                    "text": "ProClearz",
                    "docCount": 1
                },
                {
                    "label": "Q Tips",
                    "text": "Q Tips",
                    "docCount": 1
                },
                {
                    "label": "Reach",
                    "text": "Reach",
                    "docCount": 1
                },
                {
                    "label": "Robitussin",
                    "text": "Robitussin",
                    "docCount": 1
                },
                {
                    "label": "Schiff",
                    "text": "Schiff",
                    "docCount": 1
                },
                {
                    "label": "Scope",
                    "text": "Scope",
                    "docCount": 1
                },
                {
                    "label": "Similasan",
                    "text": "Similasan",
                    "docCount": 1
                },
                {
                    "label": "St Joseph",
                    "text": "St Joseph",
                    "docCount": 1
                },
                {
                    "label": "Stye",
                    "text": "Stye",
                    "docCount": 1
                },
                {
                    "label": "Sucrets",
                    "text": "Sucrets",
                    "docCount": 1
                },
                {
                    "label": "Sun Bum",
                    "text": "Sun Bum",
                    "docCount": 1
                },
                {
                    "label": "Systane",
                    "text": "Systane",
                    "docCount": 1
                },
                {
                    "label": "Thera Tears",
                    "text": "Thera Tears",
                    "docCount": 1
                },
                {
                    "label": "Therabreath",
                    "text": "Therabreath",
                    "docCount": 1
                },
                {
                    "label": "Theraworx",
                    "text": "Theraworx",
                    "docCount": 1
                },
                {
                    "label": "Thermacare",
                    "text": "Thermacare",
                    "docCount": 1
                },
                {
                    "label": "Tiger Balm",
                    "text": "Tiger Balm",
                    "docCount": 1
                },
                {
                    "label": "Tom's of Maine",
                    "text": "Tom's of Maine",
                    "docCount": 1
                },
                {
                    "label": "Unisom",
                    "text": "Unisom",
                    "docCount": 1
                },
                {
                    "label": "Vital Proteins",
                    "text": "Vital Proteins",
                    "docCount": 1
                },
                {
                    "label": "Vitron C",
                    "text": "Vitron C",
                    "docCount": 1
                },
                {
                    "label": "Voltaren",
                    "text": "Voltaren",
                    "docCount": 1
                },
                {
                    "label": "Waterpik",
                    "text": "Waterpik",
                    "docCount": 1
                },
                {
                    "label": "Wet Ones",
                    "text": "Wet Ones",
                    "docCount": 1
                },
                {
                    "label": "Xenna",
                    "text": "Xenna",
                    "docCount": 1
                },
                {
                    "label": "Xyzal",
                    "text": "Xyzal",
                    "docCount": 1
                },
                {
                    "label": "Zaditor",
                    "text": "Zaditor",
                    "docCount": 1
                },
                {
                    "label": "Zyrtec",
                    "text": "Zyrtec",
                    "docCount": 1
                }
            ]
        },
        {
            "name": "price",
            "displayName": "Price",
            "values": [
                {
                    "label": "$0 to $5",
                    "text": "-5.0",
                    "docCount": 98,
                    "from": null,
                    "to": "5.0"
                },
                {
                    "label": "$5 to $10",
                    "text": "5.0-10.0",
                    "docCount": 169,
                    "from": "5.0",
                    "to": "10.0"
                },
                {
                    "label": "$10 to $20",
                    "text": "10.0-20.0",
                    "docCount": 180,
                    "from": "10.0",
                    "to": "20.0"
                },
                {
                    "label": "$20 to $50",
                    "text": "20.0-50.0",
                    "docCount": 74,
                    "from": "20.0",
                    "to": "50.0"
                },
                {
                    "label": "Over $50",
                    "text": "50.0-",
                    "docCount": 6,
                    "from": "50.0",
                    "to": null
                }
            ]
        }
    ],
    "sorts": [
        {
            "name": "Relevance",
            "code": "relevance"
        },
        {
            "name": "Price: Low to High",
            "code": "price-asc"
        },
        {
            "name": "Price: High to Low",
            "code": "price-desc"
        }
    ]
}
```
