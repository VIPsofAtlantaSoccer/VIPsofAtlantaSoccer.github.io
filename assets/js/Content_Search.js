// #################################################################################################
// Content Search
// Dropdown and text filters for lists of articles and match days.
// Used by the Articles page, the Match Days page, and each team hub tab.
//
// Each filter bar (.Content-Search, from _content-search-filters.html) names
// its list and rows:
//     data-search-list="#Articles_List"   data-search-rows=".Article-Row"
//
// Inside the bar:
//     <select data-search-field="author">     matches the row's data-author
//         data-search-multiple                 row value is "A|B|C"; match any
//         data-search-static                   options are written in the HTML
//         data-search-sort="newest"            sort options high to low
//     <input data-search-text>                 searches the row's data-search
//     <button data-search-clear>               resets everything
//
// While any filter is set, the list gets data-search-active, so pages can
// show every match (the team hubs use this to override "See all").
// #################################################################################################

document.addEventListener( 'DOMContentLoaded', ( ) => {

    document.querySelectorAll( '.Content-Search' ).forEach( ( Bar ) => {

        const List = document.querySelector( Bar.dataset.searchList );

        if ( !List ) {
            return;
        }

        const Rows        = Array.from( List.querySelectorAll( Bar.dataset.searchRows ) );
        const Selects     = Array.from( Bar.querySelectorAll( 'select[data-search-field]' ) );
        const Text_Input  = Bar.querySelector( '[data-search-text]' );
        const Clear       = Bar.querySelector( '[data-search-clear]' );

        // -----------------------------------------------------------------------------------------
        // Helpers
        // -----------------------------------------------------------------------------------------

        function Normalize_Text( Value ) {
            return ( Value || '' ).toString( ).toLowerCase( ).trim( );
        }

        function Row_Values( Row, Select ) {
            const Raw = ( Row.dataset[ Select.dataset.searchField ] || '' ).toString( );

            if ( Select.hasAttribute( 'data-search-multiple' ) ) {
                return Raw.split( '|' ).map( ( Value ) => Value.trim( ) ).filter( ( Value ) => Value !== '' );
            }

            return Raw.trim( ) === '' ? [ ] : [ Raw.trim( ) ];
        }

        // -----------------------------------------------------------------------------------------
        // Build dropdown options from the rows
        // -----------------------------------------------------------------------------------------

        Selects.forEach( ( Select ) => {

            if ( Select.hasAttribute( 'data-search-static' ) ) {
                return;
            }

            const Value_Set = new Set( );

            Rows.forEach( ( Row ) => {
                Row_Values( Row, Select ).forEach( ( Value ) => Value_Set.add( Value ) );
            } );

            const Values = Array.from( Value_Set ).sort( ( A, B ) => A.localeCompare( B ) );

            if ( Select.dataset.searchSort === 'newest' ) {
                Values.reverse( );
            }

            Values.forEach( ( Value ) => {
                const Option = document.createElement( 'option' );
                Option.value = Value;
                Option.textContent = Value;
                Select.appendChild( Option );
            } );
        } );

        // -----------------------------------------------------------------------------------------
        // Filter
        // -----------------------------------------------------------------------------------------

        function Apply_Filters( ) {

            const Search_Text = Text_Input ? Normalize_Text( Text_Input.value ) : '';
            let Is_Active = Search_Text !== '';

            Selects.forEach( ( Select ) => {
                if ( Select.value !== '' ) {
                    Is_Active = true;
                }
            } );

            Rows.forEach( ( Row ) => {

                let Show = true;

                Selects.forEach( ( Select ) => {
                    const Selected = Normalize_Text( Select.value );

                    if ( Show && Selected !== '' ) {
                        const Values = Row_Values( Row, Select ).map( Normalize_Text );

                        if ( Values.indexOf( Selected ) === -1 ) {
                            Show = false;
                        }
                    }
                } );

                if ( Show && Search_Text !== '' && Normalize_Text( Row.dataset.search ).indexOf( Search_Text ) === -1 ) {
                    Show = false;
                }

                Row.style.display = Show ? '' : 'none';
            } );

            if ( Is_Active ) {
                List.setAttribute( 'data-search-active', '' );
            } else {
                List.removeAttribute( 'data-search-active' );
            }
        }

        Selects.forEach( ( Select ) => Select.addEventListener( 'change', Apply_Filters ) );

        if ( Text_Input ) {
            Text_Input.addEventListener( 'input', Apply_Filters );
        }

        if ( Clear ) {
            Clear.addEventListener( 'click', ( ) => {
                Selects.forEach( ( Select ) => { Select.value = ''; } );

                if ( Text_Input ) {
                    Text_Input.value = '';
                }

                Apply_Filters( );
            } );
        }
    } );
} );
